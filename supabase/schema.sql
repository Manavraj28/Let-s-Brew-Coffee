-- Enable Extensions
create extension if not exists "uuid-ossp";

-- Define Enum Types
create type order_status as enum ('pending', 'preparing', 'ready', 'completed', 'cancelled');
create type order_type as enum ('pickup', 'dine_in');
create type product_category as enum ('Coffee', 'Cold Drinks', 'Fast Food', 'Combos', 'Desserts');

-- USERS & PROFILES (Managed by Auth, but we track extra data here)
create table profiles (
  id uuid references auth.users not null primary key,
  name text,
  phone text unique,
  role text check (role in ('customer', 'staff', 'manager', 'admin')) default 'customer',
  loyalty_points int default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- PRODUCTS
create table products (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  description text,
  price decimal(10, 2) not null,
  category product_category not null,
  image_url text,
  is_available boolean default true,
  is_veg boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- LOCATIONS / OUTLETS
create table outlets (
  id uuid default uuid_generate_v4() primary key,
  slug text unique not null,
  name text not null,
  address text not null,
  phone text,
  is_open boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ORDERS
create table orders (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users, -- Nullable for guest orders
  guest_info jsonb, -- { name: "John", phone: "+91..." }
  status order_status default 'pending',
  total_amount decimal(10, 2) not null,
  order_type order_type not null,
  table_number int,
  outlet_id uuid references outlets,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ORDER ITEMS
create table order_items (
  id uuid default uuid_generate_v4() primary key,
  order_id uuid references orders not null,
  product_id uuid references products not null,
  quantity int not null check (quantity > 0),
  price_at_time decimal(10, 2) not null,
  customizations jsonb, -- { size: "Large", sugar: "None" }
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS POLICIES (Row Level Security)
alter table profiles enable row level security;
alter table products enable row level security;
alter table outlets enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;

-- Public Read Access for Menu & Outlets
create policy "Public profiles are viewable by everyone." on products for select using (true);
create policy "Public profiles are viewable by everyone." on outlets for select using (true);

-- Authenticated Users can create orders
create policy "Users can check their own orders." on orders for select using (auth.uid() = user_id);
create policy "Anyone can create order." on orders for insert with check (true);
create policy "Anyone can create order items." on order_items for insert with check (true);

-- Service Role / Admin policies (simplified for now as 'true' for simplicity, strict in prod)
create policy "Admins can do everything" on orders for all using (true); 
create policy "Admins can do everything" on order_items for all using (true);
