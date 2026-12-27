// 관리자 페이지를 불러오는 동안 보여 줄 화면
// 파일 이름이 loading.tsx면 Next.js가 알아서 쓴다. 다른 곳에서 import하지 않는다.
export default function AdminLoading() {
  // role="status"는 화면을 읽어 주는 프로그램에 "불러오는 중"이라고 알려 준다.
  return <p role="status">불러오는 중입니다...</p>;
}
