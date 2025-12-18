DROP TABLE IF EXISTS files;
DROP TABLE IF EXISTS folders;

CREATE TABLE folders (
  id serial PRIMARY KEY,
  name text NOT NULL UNIQUE
);

CREATE TABLE files (
  id serial PRIMARY KEY,
  name text NOT NULL,
  size int NOT NULL,
  folder_id int NOT NULL REFERENCES folders(id) ON DELETE CASCADE,
  UNIQUE (name, folder_id)
);

INSERT INTO folders (name) VALUES
  ('Work'),
  ('Personal'),
  ('Archive');

INSERT INTO files (name, size, folder_id) VALUES
  ('work-1.txt', 100, (SELECT id FROM folders WHERE name = 'Work')),
  ('work-2.txt', 200, (SELECT id FROM folders WHERE name = 'Work')),
  ('work-3.txt', 300, (SELECT id FROM folders WHERE name = 'Work')),
  ('work-4.txt', 400, (SELECT id FROM folders WHERE name = 'Work')),
  ('work-5.txt', 500, (SELECT id FROM folders WHERE name = 'Work')),

  ('personal-1.txt', 110, (SELECT id FROM folders WHERE name = 'Personal')),
  ('personal-2.txt', 210, (SELECT id FROM folders WHERE name = 'Personal')),
  ('personal-3.txt', 310, (SELECT id FROM folders WHERE name = 'Personal')),
  ('personal-4.txt', 410, (SELECT id FROM folders WHERE name = 'Personal')),
  ('personal-5.txt', 510, (SELECT id FROM folders WHERE name = 'Personal')),

  ('archive-1.txt', 120, (SELECT id FROM folders WHERE name = 'Archive')),
  ('archive-2.txt', 220, (SELECT id FROM folders WHERE name = 'Archive')),
  ('archive-3.txt', 320, (SELECT id FROM folders WHERE name = 'Archive')),
  ('archive-4.txt', 420, (SELECT id FROM folders WHERE name = 'Archive')),
  ('archive-5.txt', 520, (SELECT id FROM folders WHERE name = 'Archive'));
