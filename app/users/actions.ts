"use server";

import { pool } from "@/lib/db";
import { getUserByEmail, getUserById } from "@/lib/users";
import { DatabaseError } from "pg";
import { passwordCheck } from "@/lib/passwordCheck";
import { revalidatePath } from "next/cache";
import { startSession, endSession } from "@/lib/auth";
import { redirect } from "next/navigation";

// useActionState에 연결할 회원관리 서버 전용 함수들

// 이메일 중복 확인 함수 : 미리 SELECT 하지 않고, INSERT, UPDATE에서 발생한 23505 오류로 판단

function isDuplicateEmail(error: unknown): boolean {
  return error instanceof DatabaseError && error.code === "23505";
}

// 회원가입 createUser 함수

export async function createUser(
  _prev: string,
  formData: FormData,
): Promise<string> {
  // 클라이언트로부터 전송받은 데이터 저장

  // 이름 (null, undefined값이 들어오면 "" 빈문자열로 반환)
  const name = String(formData.get("name") ?? "").trim();
  // 이메일
  const email = String(formData.get("email") ?? "").trim();
  // 연락처
  const phone = String(formData.get("phone") ?? "").trim();
  // 주소
  const address = String(formData.get("address") ?? "").trim();
  // 비번
  const password = String(formData.get("password") ?? "").trim();
  // 비번 확인
  const pwChk = String(formData.get("pwChk") ?? "").trim();

  // 입력값 검증

  // 입력값 누락 검사
  if (!name) return "이름을 입력하세요";
  if (!email) return "이메일을 입력하세요";
  if (!password) return "비밀번호를 입력하세요";
  if (!pwChk) return "비밀번호 입력하세요";

  // 이메일 형식 검사 : 이메일 맨 처음 혹은 끝에 @가 오거나 아예 @가 없음 -> 오류
  if (email.indexOf("@") <= 0 || email.endsWith("@"))
    return "이메일 형식에 맞게 입력하세요.";

  // 이름 길이 검사
  if (name.length < 2 || name.length > 20) return "2~20자 내외로 입력하세요.";

  // 비밀번호 4자 이상
  if (password.length < 4) return "비밀번호는 4자 이상 입력하세요.";

  // 비밀번호 확인 불일치 검사
  if (password !== pwChk) return "비밀번호 확인값이 일치하지 않습니다.";

  // 검증을 모두 거친 경우 DB 내 user 테이블에 INSERT
  const CREATE_USER_SQL = `INSERT INTO users (user_name, email, password, phone, address) VALUES ($1, $2, $3, $4, $5)`;

  try {
    await pool.query(CREATE_USER_SQL, [name, email, password, phone, address]);
    return "회원가입이 완료되었습니다.";
  } catch (error) {
    // 이메일 중복으로 insert 오류 발생 시
    if (isDuplicateEmail(error)) return "이미 가입된 이메일입니다.";
    console.error(error);
    return "회원가입에 실패하였습니다.";
  }

  // 화면 갱신
  // revalidatePath("/login")

  // 로그인 페이지로 이동
  // redirect("로그인페이지주소")
}

// 회원 정보 수정 updateUser 함수

export async function updateUser(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const address = String(formData.get("address") ?? "").trim();
  const currentPw = String(formData.get("currentPw") ?? "").trim();
  const newPw = String(formData.get("newPw") ?? "").trim();
  const newPwChk = String(formData.get("newPwChk") ?? "").trim();

  // password 검증을 위해 id로 회원정보 가져오기
  const user = await getUserById(id);

  if (!user) return "없는 회원 정보입니다.";

  // 정보 변경 쿼리 (2가지 종류 : pw 바꾸는 경우, pw 안바꾸는 경우)
  const UPDATE_USER_PW_SQL = `UPDATE users SET user_name = $1, phone = $2, address = $3, password=$4 WHERE user_id =$5`;
  const UPDATE_USER_SQL = `UPDATE users SET user_name = $1, phone = $2, address = $3 WHERE user_id =$4`;

  // 수정 가능한 정보(이름, 연락처, 주소) 중 필수 입력값(이름)이 삭제된 상태로 저장되지 않도록
  if (!name) return "이름을 입력하세요";

  // 비밀번호 변경 시도
  try {
    if (currentPw || newPw || newPwChk) {
      // 1. 비밀번호 입력값 누락 검사
      if (!currentPw || !newPw || !newPwChk)
        return "비밀번호 변경 항목을 모두 입력하세요.";

      // 2. 기존 비밀번호 검증
      if (!passwordCheck(user.password, currentPw))
        return "비밀번호가 틀렸습니다.";

      // 3. 새 비밀번호 검증
      if (newPw.length < 4) return "비밀번호는 4자 이상 입력하세요.";

      // 4. 새 비밀번호 확인값 일치 검사
      if (newPw !== newPwChk) return "비밀번호 확인값이 일치하지 않습니다.";

      await pool.query(UPDATE_USER_PW_SQL, [name, phone, address, newPw, id]);
      return "회원정보 및 비밀번호 수정 완료";
    }
    // 비밀번호 변경 없음, 이름, 연락처, 주소 변경 쿼리
    else {
      await pool.query(UPDATE_USER_SQL, [name, phone, address, id]);
      return "회원정보 수정 완료";
    }
  } catch (error) {
    return "회원정보 수정에 실패했습니다";
  }
  // revalidatePath("/")
}

// 회원정보 삭제 deleteUser 함수
export async function deleteUser(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));
  const password = String(formData.get("password") ?? "");
  try {
    const user = await getUserById(id);
    const DELETE_USER_SQL = `DELETE FROM users WHERE user_id = $1`;
    if (!user) return "탈퇴할 회원정보가 없습니다.";
    if (!passwordCheck(user.password, password))
      return "비밀번호가 일치하지 않습니다.";
    await pool.query(DELETE_USER_SQL, [id]);
    return "탈퇴가 완료되었습니다.";
  } catch (error) {
    console.error(error);
    return "회원 탈퇴에 실패했습니다";
  }
  // revalidatePath("/");
  // revalidatePath("/");
  // redirect("/");
}

// 로그인 함수 loginUser
export async function loginUser(
  _prev: string,
  formData: FormData,
): Promise<string> {
  // 1. 이메일, 비밀번호 추출
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "").trim();

  // 2. 입력값 누락 검사
  if (!email) return "이메일을 입력해주세요.";
  if (!password) return "비밀번호를 입력해주세요.";

  // 3. getUserByEmail()로 회원정보 조회
  const user = await getUserByEmail(email);

  // 4. 회원 존재 여부 및 비밀번호 검증
  if (!user || !passwordCheck(user.password, password)) {
    return "이메일 또는 비밀번호가 올바르지 않습니다.";
  }

  // 5. startSession(user.user_id) 호출
  await startSession(user.user_id);
  // return "로그인되었습니다.";
  // 6. 홈으로 이동
  redirect("/");
}

// 로그아웃 함수 logoutUser
export async function logoutUser() {
  await endSession();
}
