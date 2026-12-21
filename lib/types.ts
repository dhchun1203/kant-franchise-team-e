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
};

// BadgeRules 타입 정의

export type BadgeRules = {
  low_sugar_max: number;
  high_protein_min: number;
  low_calorie_max: number;
};
