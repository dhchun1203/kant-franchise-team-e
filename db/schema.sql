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


-- 26.12.22. 이지혜 추가
-- 회원가입 (users) 테이블 생성
CREATE TABLE users (
    -- ID : 자동 증가, 기본키
    user_id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    -- 회원 이름 : 필수, 앞뒤 공백제외 2~20자(시작, 끝값 모두 포함)
    -- char_length 함수로 문자열에 포함된 문자의 개수를 반환
    user_name text NOT NULL CHECK (char_length(trim(user_name)) BETWEEN 2 AND 20),
    -- 이메일 : 필수, 중복 불가, @포함하며 @앞에 최소 한글자는 있어야 함, 대소문자 구분
    -- position 함수 : position(찾을 문자열 in 대상 문자열) => 처음 등장하는 위치값을 반환
    -- 위치값은 1부터 시작하므로 위치값이 1 이상이면 해당 문자가 포함되어 있다는 의미
    -- 이메일 형식은 회원가입 시 서버에서 추가 검증
    email text NOT NULL UNIQUE CHECK (position('@' in email)>1),
    -- 비밀번호 : 필수
    password text NOT NULL,
    -- 가입 시각 : 필수, 자동으로 현재 시간 입력
    created_at timestamptz NOT NULL DEFAULT now()
);

-- role 컬럼 추가
ALTER TABLE users ADD COLUMN role text NOT NULL DEFAULT 'user' CHECK (role IN ('user','admin'));

-- 연락처, 주소 추가
ALTER TABLE users
ADD COLUMN phone text,
ADD COLUMN address text;

-- Data API의 일반 사용자 접근을 비허용
-- 행 단위 접근제어 활성화
-- 전체 테이블 접근 권한 회수 (anon:로그인 하지 않은 사용자, authenticated:supabase auth로 로그인한 사용자)
-- 회원 정보처럼 민감한 데이터는 일반 사용자가 Supabase API를 통해 직접 조회하거나 수정하지 못하도록 제한하고, Next.js 서버에서 인증과 권한을 확인한 뒤 처리하는 구조
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE users FROM anon, authenticated;

-- 세션 테이블 생성
CREATE TABLE sessions (
  session_id  text          PRIMARY KEY,
  user_id     integer       NOT NULL REFERENCES users(user_id) ON DELETE CASCADE, 
  created_at  timestamptz   NOT NULL DEFAULT now(),
  expires_at  timestamptz   NOT NULL
);

ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE sessions FROM anon, authenticated;



-- 12.23. 이지혜 추가
-- orders, order_items, order_item_options 테이블 생성

CREATE TABLE orders (
  order_id integer    GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id integer     NOT NULL REFERENCES users(user_id),  -- ON DELETE CASCADE (X) 회원이 탈퇴하더라도 주문 기록을 보존하는 방향 고려
  total_price integer NOT NULL CHECK (total_price >=0),
  create_at timestamptz NOT NULL DEFAULT now()
  );

CREATE TABLE order_items (
  order_item_id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_id integer      NOT NULL REFERENCES orders(order_id) ON DELETE CASCADE,
  order_menu_id text    NOT NULL REFERENCES menus(id), -- 주문 들어갔으면 메뉴 삭제 불가
  order_menu_name text  NOT NULL, -- 주문 당시 메뉴 이름 보존
  order_qty integer     NOT NULL DEFAULT 1 CHECK (order_qty >=1),
  order_price integer   NOT NULL CHECK (order_price >=0)
);

CREATE TABLE order_item_options (
  order_item_option_id       integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_item_id integer      NOT NULL REFERENCES order_items(order_item_id) ON DELETE CASCADE,
  order_option_name text     NOT NULL REFERENCES options(name),
  order_option_price integer NOT NULL CHECK (order_option_price >= 0),
  order_option_qty integer   NOT NULL DEFAULT 1 CHECK (order_option_qty >= 1)
);

-- 테스트 주문데이터

INSERT INTO orders (user_id, total_price) VALUES (4, 3400);
INSERT INTO order_items (order_id, order_menu_id, order_menu_name, order_qty, order_price) VALUES (1,'compose:303762', '아이스 카페라떼', 1, 2900);
INSERT INTO order_item_options (order_item_id, order_option_name, order_option_price, order_option_qty) VALUES(1,'샷 추가(+500원)',500,1);

-- 조회 확인 쿼리 (정상 join 확인 완료)
SELECT * FROM orders AS O
INNER JOIN order_items AS oi ON o.order_id = oi.order_id
LEFT JOIN order_item_options AS op ON oi.order_item_id = op.order_item_id;



-- 26.12.28. 이지혜 추가
-- 맥도날드 메뉴 사진 교체 sql
UPDATE menus
SET image_url = CASE
WHEN id = 'mcdonalds:big-mac' THEN 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202302_0005-999_BigMac_1564x1564-1%3Anutrition-calculator-tile?fmt=png-alpha&extendN=0.08,0.08,0.08,0.08&utm_source=chatgpt.com'
WHEN id = 'mcdonalds:mcnuggets-4' THEN 'https://img0.didiglobal.com/static/soda_public/img_4ef918ee9598de855a9f118aeec6df6b.png'
WHEN id = 'mcdonalds:mcspicy-shanghai' THEN 'https://wsrv.nl/?url=www.mcdonalds.co.kr%2Fimages%2Fstory%2Fhistory-2003-1.jpg&w=600&h=600&fit=cover&utm_source=chatgpt.com'
-- 상하이버거 백업 링크 : 'https://www.mcdonalds.co.kr/images/story/history-2003-1.jpg'
END 
WHERE id IN (
  'mcdonalds:big-mac',
  'mcdonalds:mcnuggets-4',
  'mcdonalds:mcspicy-shanghai'
);