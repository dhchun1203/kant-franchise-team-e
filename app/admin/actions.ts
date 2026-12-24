// 이 파일의 함수는 모두 서버에서만 실행된다는 표시 (Server Action)
"use server";

import { isAdmin } from "@/lib/auth";
import { pool } from "@/lib/db";
import { revalidatePath } from "next/cache";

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
