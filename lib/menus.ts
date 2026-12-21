// 1. getMenus 함수

import { connection } from "next/server";
import { pool } from "@/lib/db";
import { BadgeRules, Menu } from "@/lib/types";

const GET_MENUS_SQL = `SELECT * FROM menus ORDER BY brand, name`;

export async function getMenus(): Promise<Menu[]> {
  await connection();
  const result = await pool.query<Menu>(GET_MENUS_SQL);
  return result.rows;
}

// 2. getMenuById 함수

const GET_MENU_BY_ID_SQL = `SELECT * FROM menus WHERE id=$1`; // $1 : 나중에 넣을 인수

export async function getMenuById(id: string): Promise<Menu | undefined> {
  // 메뉴가 없는 경우도 생각(undefined)
  const result = await pool.query<Menu>(GET_MENU_BY_ID_SQL, [id]); // $1 자리에 들어갈 값 = id
  return result.rows[0];
}

// 3. getBadgeRules 함수 : 배지 기준을 DB에서 읽어옴

const GET_BADGE_RULES_SQL = `SELECT * FROM badge_rules WHERE id=1`;

export async function getBadgeRules(): Promise<BadgeRules> {
  await connection();
  const result = await pool.query<BadgeRules>(GET_BADGE_RULES_SQL);
  return result.rows[0];
}
