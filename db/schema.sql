-- WattSpot Finals: tables + security
-- Paste into Supabase → SQL Editor → Run. Then run seed.sql.
-- One "product" = one charging station: price = ₱ per kWh, stock = free plugs right now.

create table products (
  id         bigint generated always as identity primary key,
  sku        text    not null unique,
  name       text    not null,
  category   text    not null,              -- the station's area in Quezon City
  price      numeric(10,2) not null check (price >= 0),   -- ₱ per kWh (0 = free charging)
  stock      integer not null default 0 check (stock >= 0), -- free plugs right now
  image_url  text,
  created_at timestamptz not null default now()
);

create table orders (
  id             bigint generated always as identity primary key,
  token          uuid    not null default gen_random_uuid(),
  customer_name  text    not null,
  customer_email text    not null,
  subtotal       numeric(10,2) not null default 0,
  shipping       numeric(10,2) not null default 0,
  total          numeric(10,2) not null default 0,
  created_at     timestamptz not null default now()
);

create table order_items (
  id         bigint generated always as identity primary key,
  order_id   bigint  not null references orders(id) on delete cascade,
  product_id bigint  not null references products(id),
  quantity   integer not null check (quantity > 0),
  unit_price numeric(10,2) not null,
  line_total numeric(10,2) not null
);

-- Security: Row Level Security on all three tables.
-- Only products can be read by the browser (anon). orders and order_items get no read policy.
alter table products    enable row level security;
alter table orders      enable row level security;
alter table order_items enable row level security;

create policy "anyone may read products"
  on products for select to anon using (true);

grant select on products to anon;   -- Supabase needs the grant AND the policy
