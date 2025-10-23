INSERT INTO products (name, description) VALUES
('Pro Plan', 'Pro subscription with premium features'),
('One-off Credit Pack', 'Bundle of credits for ad-hoc usage')
ON CONFLICT DO NOTHING;
