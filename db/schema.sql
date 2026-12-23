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

-- 26.12.22 전대환
-- 옵션 테이블
CREATE TABLE options (
  name text PRIMARY KEY,
  price integer NOT NULL DEFAULT 0,
  calories double precision NOT NULL DEFAULT 0,
  carbs_g double precision NOT NULL DEFAULT 0,
  protein_g double precision NOT NULL DEFAULT 0,
  fat_g double precision NOT NULL DEFAULT 0,
  sugar_g double precision NOT NULL DEFAULT 0,
  sodium_mg double precision NOT NULL DEFAULT 0,
  caffeine_mg double precision NOT NULL DEFAULT 0
);
 
-- 옵션 테이블을 메뉴 테이블에 연결하기 위한 테이블
CREATE TABLE menu_options (
  menu_id text NOT NULL REFERENCES menus(id) ON DELETE CASCADE,
  option_name text NOT NULL REFERENCES options(name) ON DELETE CASCADE,
  sort_order integer NOT NULL,
  PRIMARY KEY (menu_id, option_name)
);











-- 12.23. 이지혜 추가
-- orders, order_items 테이블 생성

CREATE TABLE orders (
  order_id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id integer NOT NULL REFERENCES users(user_id),  -- ON DELETE CASCADE (X) 회원이 탈퇴하더라도 주문 기록을 보존하는 방향 고려
  total_price integer NOT NULL CHECK (total_price >=0),
  create_at timestamptz DEFAULT now()
  )

CREATE TABLE order_items (
  order_id integer REFERENCES orders(order_id) ON DELETE CASCASDE,
  order_menu_name text REFERENCES menus(name),
  order_qty integer NOT NULL
  order_price integer NOT NULL
)