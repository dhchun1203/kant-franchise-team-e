// 1. getMenus 함수

import { connection } from "next/server";
import { pool } from "@/lib/db";
import { BadgeRules, Menu, MenuOption } from "@/lib/types";

// 옵션 조회 SQL: 연결용 테이블(menu_options)과 옵션 테이블(options)을 JOIN.
const OPTION_SQL = `SELECT mo.menu_id, o.name, o.price, o.calories, o.carbs_g, o.protein_g, o.fat_g, o.sugar_g, o.sodium_mg, o.caffeine_mg 
FROM menu_options mo
JOIN options o ON o.name = mo.option_name`;

// Menu 타입에서 options 칸만 뺀 타입.
// menus 테이블에는 options 칸이 없기 때문에, 조회한 직후의 형태는 이렇다.
type MenuRow = Omit<Menu, "options">;
// options 테이블의 타입 + menu_id : 어느 메뉴의 옵션인지
type OptionRow = MenuOption & { menu_id: string };

// 메뉴마다 자기 옵션만 골라서 붙인다.
function attachOptions(rows: MenuRow[], optionRows: OptionRow[]) {
  return rows.map((row) => {
    // menu_id 가 이 메뉴의 id와 같은 옵션만 남긴다.
    const options = optionRows.filter((option) => option.menu_id === row.id);
    // 메뉴 칸은 그대로 두고, options 칸을 붙인다.
    return { ...row, options };
  });
}

const GET_MENUS_SQL = `SELECT * FROM menus ORDER BY brand, name`;

export async function getMenus(): Promise<Menu[]> {
  await connection();
  const result = await pool.query<MenuRow>(GET_MENUS_SQL);
  // 모든 메뉴의 옵션을 한 번에 읽는다.
  const optionResult = await pool.query<OptionRow>(
    `${OPTION_SQL} ORDER BY mo.menu_id, mo.sort_order`,
  );
  // 메뉴에 옵션을 붙여 돌려준다.
  return attachOptions(result.rows, optionResult.rows);
}

// 2. getMenuById 함수

const GET_MENU_BY_ID_SQL = `SELECT * FROM menus WHERE id=$1`; // $1 : 나중에 넣을 인수

export async function getMenuById(id: string): Promise<Menu | undefined> {
  // 메뉴가 없는 경우도 생각(undefined)
  const result = await pool.query<MenuRow>(GET_MENU_BY_ID_SQL, [id]); // $1 자리에 들어갈 값 = id
  // 이 메뉴의 옵션만 읽는다.
  const optionResult = await pool.query<OptionRow>(
    `${OPTION_SQL} WHERE mo.menu_id = $1 ORDER BY mo.sort_order`,
    [id],
  );
  // 메뉴가 없으면 빈 배열이라 [0]은 undefined가 된다.
  return attachOptions(result.rows, optionResult.rows)[0];
}

// 3. getBadgeRules 함수 : 배지 기준을 DB에서 읽어옴

const GET_BADGE_RULES_SQL = `SELECT * FROM badge_rules WHERE id=1`;

export async function getBadgeRules(): Promise<BadgeRules> {
  await connection();
  const result = await pool.query<BadgeRules>(GET_BADGE_RULES_SQL);
  return result.rows[0];
}
