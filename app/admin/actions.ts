// 이 파일의 함수는 모두 서버에서만 실행된다는 표시 (Server Action)
"use server";

// 관리자 기능에 쓰는 서버 전용 함수들
import { randomUUID } from "crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { pool } from "@/lib/db";

// 관리자 기능에 쓰는 서버 전용 함수들

// 1. 품절과 판매 중을 서로 바꾸는 toggleSoldOut 함수
const TOGGLE_SOLD_OUT_SQL = `UPDATE menus SET sold_out = NOT sold_out WHERE id = $1`; // NOT : true와 false를 뒤집는다.

export async function toggleSoldOut(formData: FormData): Promise<void> {
  //  화면에서 버튼을 숨겨도 이 함수는 밖에서 부를 수 있다. 그래서 여기서 꼭 다시 확인한다.
  if (!(await isAdmin())) return;

  // 폼의 숨은 칸(name="id")에서 메뉴 id를 꺼낸다.
  const id = String(formData.get("id"));
  // $1 자리에 id를 넣어 그 메뉴 한 줄만 바꾼다.
  await pool.query(TOGGLE_SOLD_OUT_SQL, [id]);

  // 바뀐 값이 보이도록 모든 화면을 새로 그리게 한다.
  revalidatePath("/", "layout");
}

// 2. 메뉴의 가격, 영양, 품절을 저장하는 updateMenu 함수
// $1 ~ $10 자리에는 아래 배열의 갑싱 순서대로 들어간다.
const UPDATE_MENU_SQL = `UPDATE menus SET price = $1, calories = $2, carbs_g = $3, protein_g = $4, fat_g = $5, sugar_g = $6, sodium_mg = $7, caffeine_mg = $8, sold_out = $9 WHERE id = $10`;

// useActionState에 연결하는 함수라 첫 번째 값으로 이전 결과(prevState)를 받는다.
// 돌려주는 글자가 화면의 안내 문구가 된다.
export async function updateMenu(
  prevState: string,
  formData: FormData,
): Promise<string> {
  // 관리자가 아니면 여겨시 멈춘다.
  if (!(await isAdmin())) return "관리자만 수정할 수 있습니다.";

  const id = String(formData.get("id"));

  // 폼 값은 모두 글자로 온다. 숫자 칸이라 Number로 바꾼다.
  const numbers = [
    Number(formData.get("price")),
    Number(formData.get("calories")),
    Number(formData.get("carbs_g")),
    Number(formData.get("protein_g")),
    Number(formData.get("fat_g")),
    Number(formData.get("sugar_g")),
    Number(formData.get("sodium_mg")),
    Number(formData.get("caffeine_mg")),
  ];

  // 숫자가 아니거나 0보다 작은 값이 하나라도 있으면 지정하지 않는다.
  if (numbers.some((value) => Number.isNaN(value) || value < 0)) {
    return "0 이상의 숫자를 입력해 주세요.";
  }
  // price 칸은 DB에서 정수(integer)라 소수를 넣으면 오류가 난다.
  if (!Number.isInteger(numbers[0])) {
    return "가격은 소수점 없이 입력해 주세요.";
  }

  // 체크박스는 체크했을 때만 "on"이 온다. 체크하지 않으면 null이다.
  const soldOut = formData.get("sold_out") === "on";

  const result = await pool.query(UPDATE_MENU_SQL, [...numbers, soldOut, id]);
  // row Count: 바뀐 줄 수. 0이면 그 id의 메뉴가 없다는 뜻이다.
  if (result.rowCount === 0) return "메뉴를 찾을 수 없습니다.";

  // 바뀐 값이 보이도록 모든 화면을 새롷 그리게 한다.
  revalidatePath("/", "layout");
  return "저장되었습니다.";
}

// 배지 기준을 저장하는 updateBadgeRules 함수
// badge_rules 표에는 id가 1인 줄 하나만 있다.
const UPDATE_BADGE_RULES_SQL = `UPDATE badge_rules SET low_sugar_max = $1, high_protein_min = $2, low_calorie_max = $3 WHERE id = 1`;

export async function updateBadgeRulse(
  prevState: string,
  formData: FormData,
): Promise<string> {
  // 관리자가 아니면 여기서 멈춘다.
  if (!(await isAdmin())) return "관리자만 수정할 수 있습니다.";

  // 폼 값은 글자로 오므로 숫자로 바꾼다.
  const numbers = [
    Number(formData.get("low_sugar_max")),
    Number(formData.get("high_protein_min")),
    Number(formData.get("low_calorie_max")),
  ];

  // 숫자가 아니거나 0보다 작은 값이 하나라도 있으면 저장하지 않는다.
  if (numbers.some((value) => Number.isNaN(value) || value < 0)) {
    return "0 이상의  숫자를 입력해 주세요.";
  }

  await pool.query(UPDATE_BADGE_RULES_SQL, numbers);

  // 배지는 홈과 상세에 모두 나오니 모든 화면을 새로 그리게 한다.
  revalidatePath("/", "layout");
  return "저장되었습니다.";
}

// 4. 새 메뉴를 저장하는 createMenu 함수
// source_url은 원래 데이터를 가져온 주소다. 직접 등록한 메뉴는 없으니 빈 글자를 넣는다.
// sold_out은 적지 않으면 DB가 false(판매 중)로 채운다.
const CREATE_MENU_SQL = `INSERT INTO menus (id, brand, category, name, image_url, source_url, price, calories, carbs_g, protein_g, fat_g, sugar_g, sodium_mg, caffeine_mg) VALUES ($1, $2, $3, $4, $5, '', $6, $7, $8, $9, $10, $11, $12, $13)`;

export async function createMenu(
  prevState: string,
  formData: FormData,
): Promise<string> {
  // 관리자가 아니면 여기서 멈춘다.
  if (!(await isAdmin())) return "관리자만 등록할 수 있습니다.";

  // 글자 칸은 앞뒤 공백을 지운다.
  const brand = String(formData.get("brand") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  const imageUrl = String(formData.get("image_url") ?? "").trim();

  // 하나라도 비어 있으면 저장하지 않는다.
  if (!brand || !category || !name) {
    return "브랜드, 분류, 이름을 모두 입력해 주세요.";
  }
  if (!imageUrl.startsWith("https://")) {
    return "이미지 주소는 https:// 로 시작해야 합니다.";
  }

  // 숫자 칸을 꺼내 확인한다. updateMenu와 같은 방식이다.
  const numbers = [
    Number(formData.get("price")),
    Number(formData.get("calories")),
    Number(formData.get("carbs_g")),
    Number(formData.get("protein_g")),
    Number(formData.get("fat_g")),
    Number(formData.get("sugar_g")),
    Number(formData.get("sodium_mg")),
    Number(formData.get("caffeine_mg")),
  ];
  if (numbers.some((value) => Number.isNaN(value) || value < 0)) {
    return "0 이상의 숫자를 입력해 주세요.";
  }

  // 메뉴 id는 겹치면 안된다. randomUUID()가 겹치지 않는 글자를 만들어 준다.
  const id = "admin:" + randomUUID();
  await pool.query(CREATE_MENU_SQL, [
    id,
    brand,
    category,
    name,
    imageUrl,
    ...numbers,
  ]);

  // 바뀐 값이 보이도록 모든 화면을 새로 그리게 한다.
  revalidatePath("/", "layout");
  // 방금 등록한 메뉴가 바로 보이도록, 그 이름으로 검색한 화면으로 보낸다.
  redirect("/admin?q=" + encodeURIComponent(name));
}

// 5. 메뉴를 지우는 deleteMEnu 함수
// 이 메뉴의 옵션 연결(menu_options)은 DB가 같이 지운다. (표를 만들 때 ON DELETE CASCADE를 넣었다.)
const DELETE_MENU_SQL = `DELETE FROM menus WHERE id = $1`;

export async function deleteMenu(
  prevState: string,
  formData: FormData,
): Promise<string> {
  // 관리자가 아니면 여기서 멈춘다.
  if (!(await isAdmin())) return "관리자만 삭제할 수 있습니다.";

  const id = String(formData.get("id"));

  // 다른 표에서 쓰고 있는 메뉴면 DB가 삭제를 거절하고 오류를 낸다. 그떄는 안내 문구를 돌려준다.
  try {
    await pool.query(DELETE_MENU_SQL, [id]);
  } catch (error) {
    console.error("메뉴 삭제 실패", error);
    return "삭제하지 못했습니다. 대신 품절로 바꿔 주세요.";
  }

  // 바뀐 값이 보이도록 모든 화면을 새로 그리게 한다.
  revalidatePath("/", "layout");
  // 지운 메뉴의 수정 화면에 남아 있지 않게 관리자 페이지로 보낸다.
  // redirect는 오류를 던지는 방식으로 이동해서 try 안에 쓰면 안된다.
  redirect("/admin");
}
