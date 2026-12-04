INSERT INTO employees(name,email,department,job_title) VALUES
('Aarav Sharma','aarav.sharma@example.com','Engineering','Platform Engineer'),
('Meera Singh','meera.singh@example.com','Human Resources','HR Specialist'),
('Kabir Verma','kabir.verma@example.com','Finance','Accountant')
ON CONFLICT(email) DO NOTHING;
