CREATE TABLE IF NOT EXISTS designs (id uuid PRIMARY KEY, scene varchar(20) NOT NULL, face varchar(20) NOT NULL, zone varchar(100) NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
