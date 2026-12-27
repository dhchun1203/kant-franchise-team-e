// 페이지 번호 링크. 주소의 ?page= 값만 바꿔서 이동한다.
import Link from "next/link";

// 부모가 넘겨주는 props의 모양
type PaginationProps = {
  // 지금 검색어. 페이지를 옮겨도 검색이 풀리지 않게 주소에 같이 넣는다.
  keyword: string;
  // 지금 페이지
  page: number;
  // 전체 페이지 수
  totalPages: number;
};

export default function Pagination({
  keyword,
  page,
  totalPages,
}: PaginationProps) {
  // 1부터 totalPages까지 번호 배열을 만든다. 예) 3이면 [1, 2, 3]
  const numbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav aria-label="페이지" className="flex flex-wrap gap-1">
      {numbers.map((number) => (
        <span key={number} className="py-2">
          {/* 지금 페이지는 굵은 글자로, 나머지는 링크로 보여 준다. */}
          {number === page ? (
            <strong className="btn-main">{number}</strong>
          ) : (
            <Link
              className="btn"
              href={`/admin?q=${encodeURIComponent(keyword)}&page=${number}`}
            >
              {number}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
