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
