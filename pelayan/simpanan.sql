-- Teroka: progress pemain yang log masuk. Seorang satu baris, terikat pada akaun.
-- Jadual duduk dalam skema `sulit` yang tidak didedahkan. Game hanya boleh guna tiga fungsi di bawah, dan hanya selepas log masuk.
create table if not exists sulit.simpanan (
  uid       uuid primary key references auth.users (id) on delete cascade,
  v         integer not null default 1,        -- naik satu setiap kali disimpan
  data      jsonb not null check (jsonb_typeof(data) = 'object'),
  peranti   text not null default '',          -- 'phone' atau 'laptop', untuk skrin pilih progress
  kemas     timestamptz not null default now(),
  lama      jsonb,                             -- salinan sehari sebelum, untuk pulihkan jika ada masalah
  lama_pada timestamptz
);
alter table sulit.simpanan enable row level security;
revoke all on sulit.simpanan from public, anon, authenticated;

-- p_v: versi yang peranti ni dah ada. Data hanya dihantar bila versi di pelayan berbeza
create or replace function public.awan_ambil(p_v integer default 0)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare u uuid := auth.uid(); r sulit.simpanan%rowtype;
begin
  if u is null then raise exception 'perlu log masuk' using errcode = '42501'; end if;
  select * into r from sulit.simpanan where uid = u;
  if not found then return jsonb_build_object('v', 0); end if;
  if r.v = p_v then return jsonb_build_object('v', r.v); end if;
  return jsonb_build_object('v', r.v, 'data', r.data, 'peranti', r.peranti, 'kemas', r.kemas);
end $$;

-- p_v: versi yang peranti ni kemas kini. Kalau peranti lain dah simpan dulu, tiada apa ditulis dan data di pelayan dipulangkan
create or replace function public.awan_simpan(p_v integer, p_data jsonb, p_peranti text default '')
returns jsonb language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); r sulit.simpanan%rowtype; q text := left(regexp_replace(coalesce(p_peranti,''), '[^a-z]', '', 'g'), 12);
begin
  if u is null then raise exception 'perlu log masuk' using errcode = '42501'; end if;
  if p_data is null or jsonb_typeof(p_data) <> 'object' or p_data = '{}'::jsonb then raise exception 'tidak sah' using errcode = '22023'; end if;
  if octet_length(p_data::text) > 200000 then raise exception 'terlalu besar' using errcode = '54000'; end if;
  insert into sulit.simpanan (uid, data, peranti) values (u, p_data, q) on conflict (uid) do nothing;
  if found then return jsonb_build_object('ok', true, 'v', 1); end if;
  select * into r from sulit.simpanan where uid = u for update;
  if r.v <> p_v then return jsonb_build_object('ok', false, 'v', r.v, 'data', r.data, 'peranti', r.peranti, 'kemas', r.kemas); end if;
  if r.kemas > clock_timestamp() - interval '2 seconds' then raise exception 'terlalu kerap' using errcode = '54000'; end if;
  update sulit.simpanan set v = r.v + 1, data = p_data, peranti = q, kemas = clock_timestamp(),
    lama = case when r.lama_pada is null or r.lama_pada < now() - interval '1 day' then r.data else r.lama end,
    lama_pada = case when r.lama_pada is null or r.lama_pada < now() - interval '1 day' then now() else r.lama_pada end
  where uid = u;
  return jsonb_build_object('ok', true, 'v', r.v + 1);
end $$;

-- padam akaun sendiri: akaun, sesi dan progress hilang terus
create or replace function public.awan_padam()
returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'perlu log masuk' using errcode = '42501'; end if;
  delete from auth.users where id = auth.uid();
end $$;

revoke all on function public.awan_ambil(integer), public.awan_simpan(integer,jsonb,text), public.awan_padam() from public, anon;
grant execute on function public.awan_ambil(integer), public.awan_simpan(integer,jsonb,text), public.awan_padam() to authenticated;
