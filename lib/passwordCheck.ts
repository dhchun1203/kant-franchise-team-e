// 비밀번호 일치여부 확인 함수(같으면 true, 다르면 false)
export function passwordCheck(currentPw: string, inputPw: string): boolean {
  return currentPw === inputPw;
}
