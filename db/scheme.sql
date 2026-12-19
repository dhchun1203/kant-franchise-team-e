-- 26.12.20 전대환 추가
-- 메뉴 테이블 추가
CREATE TABLE menus (
  id text PRIMARY KEY,
  brand text NOT NULL,
  category text NOT NULL,
  name text NOT NULL,
  price integer NOT NULL,
  calories double precision NOT NULL,
  carbs_g double precision NOT NULL,
  protein_g double precision NOT NULL,
  fat_g double precision NOT NULL,
  sugar_g double precision NOT NULL,
  sodium_mg double precision NOT NULL,
  caffeine_mg double precision NOT NULL,
  image_url text NOT NULL,
  source_url text NOT NULL,
  sold_out boolean NOT NULL DEFAULT false
);