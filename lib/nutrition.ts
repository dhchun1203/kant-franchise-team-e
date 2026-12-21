import { BadgeRules, Menu } from "./types";

export function getBadges(menu: Menu, rules: BadgeRules): string[] {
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
