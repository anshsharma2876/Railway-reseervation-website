-- Sample data for the Labour Management System

-- Labour Categories
INSERT INTO labour_categories (name) VALUES
('Plumber'),
('Electrician'),
('Carpenter'),
('Painter'),
('Mechanic'),
('Gardener'),
('Cleaner'),
('Construction Worker');

-- Users
-- password for all is 'password123'
-- Hashed password for 'password123' is '$2a$10$E.Exi9b8iLpS/9.I8c.sA.dC6A.rJzG8.N.C.p4B5j3G.xY2z.i'
INSERT INTO users (username, password, email, role) VALUES
('johndoe', '$2a$10$E.Exi9b8iLpS/9.I8c.sA.dC6A.rJzG8.N.C.p4B5j3G.xY2z.i', 'johndoe@example.com', 'customer'),
('plumber_pete', '$2a$10$E.Exi9b8iLpS/9.I8c.sA.dC6A.rJzG8.N.C.p4B5j3G.xY2z.i', 'pete@example.com', 'labour'),
('electric_emma', '$2a$10$E.Exi9b8iLpS/9.I8c.sA.dC6A.rJzG8.N.C.p4B5j3G.xY2z.i', 'emma@example.com', 'labour'),
('dealer_dan', '$2a$10$E.Exi9b8iLpS/9.I8c.sA.dC6A.rJzG8.N.C.p4B5j3G.xY2z.i', 'dan@example.com', 'dealer');

-- Labour Profiles
INSERT INTO labour_profiles (user_id, category_id, description, rate) VALUES
(2, 1, 'Experienced plumber with 10 years of experience.', 50.00),
(3, 2, 'Certified electrician for residential and commercial projects.', 60.00);

-- Dealer Profiles
INSERT INTO dealer_profiles (user_id, company_name, materials, address) VALUES
(4, 'Dan''s Building Supplies', 'Cement, Bricks, Sand', '123 Main St, Cityville');
