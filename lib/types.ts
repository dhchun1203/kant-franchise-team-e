// 계산 결과의 모양: 가격과 영양 숫자 8칸.
// 한 잔 값, 장바구니 합계, 오늘 합계, 1일 기준치를 이 모양으로 담는다.
export type Total = {
  price: number;
  calories: number;
  carbs_g: number;
  protein_g: number;
  fat_g: number;
  sugar_g: number;
  sodium_mg: number;
  caffeine_mg: number;
};

// 옵션 하나. 이름 + 고르면 가격과 영양이 "얼마나 바뀌는지"(더하거나 빼는 값)
export type MenuOption = { name: string } & Total;

// Menu 데이터 타입 정의

export type Menu = {
  id: string;
  brand: string;
  category: string;
  name: string;
  price: number;
  calories: number;
  carbs_g: number;
  protein_g: number;
  fat_g: number;
  sugar_g: number;
  sodium_mg: number;
  caffeine_mg: number;
  image_url: string;
  source_url: string;
  sold_out: boolean;
  options: MenuOption[];
};

// BadgeRules 타입 정의

export type BadgeRules = {
  low_sugar_max: number;
  high_protein_min: number;
  low_calorie_max: number;
};

// User 타입 정의
// 참고 : pg 라이브러리가 sql의 timestamptz -> js의 Date 객체로 변환
export type User = {
  user_id: number;
  user_name: string;
  email: string;
  password: string;
  created_at: Date;
  role: "user" | "admin";
  phone: string | null;
  address: string | null;
};

// Session 타입 정의
export type Session = {
  session_id: string;
  user_id: number;
  created_at: Date;
  expires_at: Date;
};

// 장바구니 한 줄. 같은 메뉴라도 옵션이 다르면 key가 달라 다른 줄이 된다.
export type CartItem = {
  // 메뉴 id와 옵션 이름을 합친 값
  key: string;
  // 메뉴는 id만 담고, 이름과 가격은 DB 값에서 찾는다.
  menuId: string;
  // 고른 옵션 이름들
  optionNames: string[];
  // 수량
  quantity: number;
};

// 주문조회시 주문건별 타입 OrderSummary
export type OrderSummary = {
  order_id: number;
  user_id: number;
  order_summary: string;
  total_price: number;
  create_at: Date;
};

// Order 타입
export type Order = {
  order_id: number;
  user_id: number;
  total_price: number;
  create_at: Date;
};

// 기간별 주문건수 및 매출액 조회 타입 SalesSummary
export type SalesSummary = {
  sales_count: number;
  sales_amount: number;
  sales_date: Date;
};

// 카테고리별 누적 매출액 조회 CategorySales
export type CategorySales = {
  category: string;
  category_amount: number;
};

// OrderItem 타입
export type OrderItem = {
  order_item_id: number;
  order_id: number;
  order_menu_id: string;
  order_menu_name: string;
  order_qty: number;
  order_price: number;
};

// OrderItemOption 타입
export type OrderItemOption = {
  order_item_option_id: number;
  order_item_id: number;
  order_option_name: string;
  order_option_price: number;
  order_option_qty: number;
};

// 주문 상세 JOIN 조회 결과의 한 행
export type OrderDetailRow = {
  order_id: number;
  total_price: number;
  order_item_id: number;
  order_menu_name: string;
  order_price: number;
  order_qty: number;
  order_item_option_id: number | null;
  order_option_name: string | null;
  order_option_price: number | null;
  order_option_qty: number | null;
};

// 마이페이지에 보여 줄 주문 메뉴 하나
export type MyOrderLine = {
  menuName: string;
  // 고른 옵션 이름들
  optionNames: string[];
  // 수량
  quantity: number;
};

// 마이페이지에 보여 줄 주문 한 건
export type MyOrder = {
  orderId: number;
  totalPrice: number;
  // 주문한 시각
  createdAt: Date;
  // 이 주문에 담긴 메뉴들
  lines: MyOrderLine[];
};
