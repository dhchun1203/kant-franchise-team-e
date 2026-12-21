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

-- 26.12.21. 이지혜 추가
-- 뱃지 임계값 테이블 추가 및 초기값 입력
CREATE TABLE badge_rules (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  low_sugar_max double precision NOT NULL,
  high_protein_min double precision NOT NULL,
  low_calorie_max double precision NOT NULL
);

INSERT INTO badge_rules (low_sugar_max, high_protein_min, low_calorie_max) VALUES (10, 15, 100);