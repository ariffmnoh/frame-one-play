-- Teroka: carta ikan paling besar
-- Jadual duduk dalam skema `sulit` yang tidak didedahkan. Game hanya boleh guna tiga fungsi di bawah.
create schema if not exists sulit;
revoke all on schema sulit from public, anon, authenticated;

-- berat maksimum setiap spesies dalam gram, sama dengan ikan.js
create table if not exists sulit.spesies (kod text primary key, maks integer not null check (maks > 0));
insert into sulit.spesies (kod, maks) values
  ('puyu',160),('keli',1600),('haruan',3200),('tengadak',1700),('baung',5500),('sebarau',6500),('belida',7000),
  ('jelawat',9000),('patin',22000),('toman',18000),('tapah',62000),('ketutu',7200),('semah',9000),('empurau',21000)
on conflict (kod) do update set maks = excluded.maks;

create table if not exists sulit.pemain (
  id     text primary key check (id ~ '^[a-z0-9]{10}$'),
  kunci  text not null,                       -- hash sha256, kunci sebenar hanya ada dalam phone pemain
  nama   text not null check (char_length(nama) between 1 and 14),
  sorok  boolean not null default false,      -- tukar jadi true untuk sembunyikan nama yang tak elok
  dibuat timestamptz not null default now(),
  kemas  timestamptz not null default now()
);
create index if not exists pemain_dibuat on sulit.pemain (dibuat);

create table if not exists sulit.rekod (
  pemain text not null references sulit.pemain (id) on delete cascade,
  jenis  text not null references sulit.spesies (kod),
  gram   integer not null check (gram > 0),
  masa   timestamptz not null default now(),
  primary key (pemain, jenis)
);
create index if not exists rekod_jenis on sulit.rekod (jenis, gram desc);
alter table sulit.spesies enable row level security;
alter table sulit.pemain  enable row level security;
alter table sulit.rekod   enable row level security;

create or replace function public.hantar_rekod(p_id text, p_kunci text, p_nama text, p_rekod jsonb)
returns void language plpgsql security definer set search_path = '' as $$
declare h text; ada sulit.pemain%rowtype; n text; k text; v jsonb; g integer; m integer;
begin
  if p_id !~ '^[a-z0-9]{10}$' or char_length(coalesce(p_kunci,'')) not between 24 and 64 then raise exception 'tidak sah'; end if;
  n := left(btrim(regexp_replace(coalesce(p_nama,''), '[[:cntrl:]<>]', '', 'g')), 14);
  if n = '' or p_rekod is null or jsonb_typeof(p_rekod) <> 'object' then raise exception 'tidak sah'; end if;
  if (select count(*) from jsonb_object_keys(p_rekod)) > 20 then raise exception 'tidak sah'; end if;
  h := encode(sha256(convert_to(p_kunci, 'UTF8')), 'hex');
  select * into ada from sulit.pemain where id = p_id for update;
  if found then
    if ada.kunci <> h then raise exception 'kunci salah'; end if;
    if ada.kemas > clock_timestamp() - interval '2 seconds' then raise exception 'terlalu kerap'; end if;
    update sulit.pemain set nama = n, kemas = clock_timestamp() where id = p_id;
  else
    if (select count(*) from sulit.pemain where dibuat > now() - interval '1 minute') >= 120 then raise exception 'terlalu ramai'; end if;
    insert into sulit.pemain (id, kunci, nama, kemas) values (p_id, h, n, clock_timestamp());
  end if;
  for k, v in select * from jsonb_each(p_rekod) loop
    select maks into m from sulit.spesies where kod = k;
    continue when not found or jsonb_typeof(v) <> 'number' or (v::text)::numeric not between 1 and m;
    g := round((v::text)::numeric);
    insert into sulit.rekod as r (pemain, jenis, gram) values (p_id, k, g)
    on conflict (pemain, jenis) do update set gram = excluded.gram, masa = now() where excluded.gram > r.gram;
  end loop;
end $$;

-- satu baris seorang: ikan paling berat dia. Kau sendiri sentiasa disertakan, walaupun jauh di bawah
create or replace function public.carta(p_jenis text default null, p_id text default null, p_had integer default 50)
returns table (no bigint, id text, nama text, jenis text, gram integer) language sql stable security definer set search_path = '' as $$
  with satu as (
    select distinct on (r.pemain) r.pemain, p.nama, r.jenis, r.gram, r.masa
    from sulit.rekod r join sulit.pemain p on p.id = r.pemain
    where (not p.sorok or p.id = p_id) and (p_jenis is null or r.jenis = p_jenis)
    order by r.pemain, r.gram desc
  ), susun as (select row_number() over (order by s.gram desc, s.masa) as no, s.* from satu s)
  select s.no, s.pemain, s.nama, s.jenis, s.gram from susun s
  where s.no <= least(greatest(coalesce(p_had,50),1),100) or s.pemain = p_id order by s.no
$$;

create or replace function public.buang_rekod(p_id text, p_kunci text)
returns void language sql security definer set search_path = '' as $$
  delete from sulit.pemain where id = p_id and kunci = encode(sha256(convert_to(p_kunci, 'UTF8')), 'hex')
$$;

revoke all on function public.hantar_rekod(text,text,text,jsonb), public.carta(text,text,integer), public.buang_rekod(text,text) from public;
grant execute on function public.hantar_rekod(text,text,text,jsonb), public.carta(text,text,integer), public.buang_rekod(text,text) to anon, authenticated;
