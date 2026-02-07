-- OUTLETS
insert into outlets (slug, name, address, phone) values
  ('jagatpura', 'Let''s Brew Coffee - Jagatpura', 'Shop 12, Gary Complex, Jagatpura, Jaipur', '+91 98765 43210'),
  ('pratap-nagar', 'Let''s Brew Coffee - Pratap Nagar', 'Sector 3, Pratap Nagar, Jaipur', '+91 98765 43211'),
  ('vaishali-nagar', 'Let''s Brew Coffee - Vaishali Nagar', 'C-Scheme, Vaishali Nagar, Jaipur', '+91 98765 43212');

-- PRODUCTS
insert into products (name, description, price, category, image_url, is_veg) values
  ('Cappuccino', 'Rich espresso with steamed milk foam.', 120.00, 'Coffee', 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=2675&auto=format&fit=crop', true),
  ('Latte', 'Smooth espresso with steamed milk.', 140.00, 'Coffee', 'https://images.unsplash.com/photo-1511537632536-b7a57a627993?q=80&w=2670&auto=format&fit=crop', true),
  ('Cold Coffee', 'Classic cold coffee with ice cream.', 150.00, 'Cold Drinks', 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=2574&auto=format&fit=crop', true),
  ('Veg Sandwich', 'Grilled sandwich with fresh veggies.', 90.00, 'Fast Food', 'https://images.unsplash.com/photo-1528736235302-52922dfa4a51?q=80&w=2598&auto=format&fit=crop', true),
  ('Coffee + Sandwich Combo', 'Perfect working lunch.', 200.00, 'Combos', 'https://images.unsplash.com/photo-1493455198970-cc19c48b2610?q=80&w=2670&auto=format&fit=crop', true),
  ('Chocolate Brownie', 'Warm brownie with chocolate sauce.', 110.00, 'Desserts', 'https://images.unsplash.com/photo-1606312619070-d48b7065e1b4?q=80&w=2536&auto=format&fit=crop', true);
