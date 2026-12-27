import { BadgeRules, CartItem, Menu, Total } from "./types";

// 모든 칸이 0인 Total. 합계를 구할 때 출발점으로 쓴다.
export const ZERO: Total = {
  price: 0,
  calories: 0,
  carbs_g: 0,
  protein_g: 0,
  fat_g: 0,
  sugar_g: 0,
  sodium_mg: 0,
  caffeine_mg: 0,
};

// 1일 기준치(식약처 기준치)
export const DAILY: Total = {
  price: 0,
  calories: 2000,
  carbs_g: 324,
  protein_g: 55,
  fat_g: 54,
  sugar_g: 100,
  sodium_mg: 2000,
  caffeine_mg: 400,
};

// 화면에 보여 줄 영양 칸 목록 (이름, 단위)
export const NUTRIENTS: { key: keyof Total; label: string; unit: string }[] = [
  // key: keyof Total 은 Total 타입의 키 들을 유니온 타입으로 쓰는 것을 함축시키는 문법이다.
  // 즉, keyof Total을 풀어쓰면 "price" | "calories" | "carbs_g" | "protein_g" | "fat_g" | "sugar_g" | "sodium_mg" | "caffeine_mg" 이렇게 쓸 수 있다.
  { key: "calories", label: "열량", unit: "kcal" },
  { key: "carbs_g", label: "탄수화물", unit: "g" },
  { key: "protein_g", label: "단백질", unit: "g" },
  { key: "fat_g", label: "지방", unit: "g" },
  { key: "sugar_g", label: "당류", unit: "g" },
  { key: "sodium_mg", label: "나트륨", unit: "mg" },
  { key: "caffeine_mg", label: "카페인", unit: "mg" },
];

// 두 Total을 칸마다 더한다.
export function addTotal(a: Total, b: Total): Total {
  return {
    price: a.price + b.price,
    calories: a.calories + b.calories,
    carbs_g: a.carbs_g + b.carbs_g,
    protein_g: a.protein_g + b.protein_g,
    fat_g: a.fat_g + b.fat_g,
    sugar_g: a.sugar_g + b.sugar_g,
    sodium_mg: a.sodium_mg + b.sodium_mg,
    caffeine_mg: a.caffeine_mg + b.caffeine_mg,
  };
}

// 상품 수량(times) 만큼 Total의 모든 값에 곱한다.
export function multiplyTotal(a: Total, times: number): Total {
  return {
    price: a.price * times,
    calories: a.calories * times,
    carbs_g: a.carbs_g * times,
    protein_g: a.protein_g * times,
    fat_g: a.fat_g * times,
    sugar_g: a.sugar_g * times,
    sodium_mg: a.sodium_mg * times,
    caffeine_mg: a.caffeine_mg * times,
  };
}

// 옵션을 빼다가 0보다 작아진 칸은 0으로 맞춘다. (디카페인으로 카페인이 음수가 되는 경우 대비)
function notBelowZero(a: Total): Total {
  return {
    price: Math.max(0, a.price),
    calories: Math.max(0, a.calories),
    carbs_g: Math.max(0, a.carbs_g),
    protein_g: Math.max(0, a.protein_g),
    fat_g: Math.max(0, a.fat_g),
    sugar_g: Math.max(0, a.sugar_g),
    sodium_mg: Math.max(0, a.sodium_mg),
    caffeine_mg: Math.max(0, a.caffeine_mg),
  };
}

// 메뉴 1개 + 고른 옵션들 = 한 잔(한 개)의 가격과 영양
export function calcUnit(menu: Menu, optionNames: string[]): Total {
  // 고른 이름에 들어 있는(해당하는) 옵션만 남긴다. (이 메뉴에 없는 옵션 이름은 저절로 빠진다.)
  // 사용자가 고른 옵션들이 optionName 배열에 들어올거고 메뉴가 가진 옵션 중 고른 것만 남기는 작업
  const picked = menu.options.filter((option) =>
    optionNames.includes(option.name),
  );

  // 메뉴 값에서 출발해 옵션 값을 하나씩 더한다.
  let total: Total = menu; // 출발은 옵션을 더하기 전 메뉴의 가격과 영양값(price, calories, carbs_g.. 등등)
  for (const option of picked) {
    // 고른 옵션들이 가지고 있는 옵션 값들(price, calories, carbs_g.. 등등)을 더한다.
    total = addTotal(total, option);
  }

  // 음수가 된 칸을 0으로 맞춰 돌려준다.
  return notBelowZero(total);
}

// 장바구니 한 줄의 key. 옵션 순서가 달라도 같은 key가 되도록 정렬한다.
export function makeCartKey(menuId: string, optionNames: string[]): string {
  // 원본을 바꾸지 않게 복사한 뒤 정렬한다.
  const sorted = [...optionNames].sort();
  // 예) 메뉴id|샷 추가, 시럽 추가
  return menuId + "|" + sorted.join(",");
}

// 장바구니 전체 합계. 메뉴를 찾을 수 없는 줄은 건너뛴다.
export function calcCartTotal(cart: CartItem[], menus: Menu[]): Total {
  // 0 에서 출발해 한 줄씩 더한다.
  let total = ZERO;
  for (const item of cart) {
    // 이 줄의 메뉴를 찾는다.
    const menu = menus.find((m) => m.id === item.menuId);
    if (!menu) {
      continue;
    }
    // 옵션까지 더한 한 개의 값
    const unit = calcUnit(menu, item.optionNames);
    // 한 개 값에 수량을 곱해 합계에 더한다.
    total = addTotal(total, multiplyTotal(unit, item.quantity));
  }
  return total;
}

export function getBadges(menu: Total, rules: BadgeRules): string[] {
  const badges: string[] = [];

  if (menu.sugar_g <= rules.low_sugar_max) {
    badges.push("저당");
  }
  if (menu.protein_g >= rules.high_protein_min) {
    badges.push("고단백");
  }
  if (menu.calories <= rules.low_calorie_max) {
    badges.push("저칼로리");
  }

  return badges;
}

// 탄수화물, 단백질, 지방이 열량에서 차지하는 비율(%)
// 1g당 열량: 탄수화물 4kcal, 단백질 4kcal, 지방 9kcal
export function macroRatio(amount: Total) {
  // 그램을 열량으로 바꾼다
  const carbs = amount.carbs_g * 4;
  const protein = amount.protein_g * 4;
  const fat = amount.fat_g * 9;
  // 세 열량의 합
  const sum = carbs + protein + fat;
  // 0으로 나누지 않게 먼저 돌려준다
  if (sum === 0) {
    return { carbs: 0, protein: 0, fat: 0 };
  }
  return {
    // 전체에서 차지하는 비율을 반올림한 %
    carbs: Math.round((carbs / sum) * 100),
    protein: Math.round((protein / sum) * 100),
    fat: Math.round((fat / sum) * 100),
  };
}
