// 메뉴 관리 표. 메뉴 목록을 받아 한 줄씩 그린다.
import Link from "next/link";
import { toggleSoldOut } from "@/app/admin/actions";
import { Menu } from "@/lib/types";

// 부모가 넘겨주는 props의 모양
type MenuTableProps = {
  // 이번 페이지에 보여 줄 메뉴들
  menus: Menu[];
  // 검색에 맞는 메뉴 전체 개수
  total: number;
};

export default function MenuTable({ menus, total }: MenuTableProps) {
  return (
    <section className="box">
      <h2 className="mb-4 text-2xl">메뉴 관리</h2>
      <p className="text-sm mb-3">총 {total}개 메뉴</p>
      {/* 검색에 맞는 메뉴가 없을 때 */}
      {total === 0 && <p>검색 결과가 없습니다.</p>}
      {/* 표가 화면보다 넓으면 옆으로 밀어 볼 수 있게 */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm whitespace-nowrap">
          {/* 표 제목 줄 */}
          <thead>
            <tr className="border-b border-line text-left">
              <th className="py-3 pr-4">브랜드</th>
              <th className="py-3 pr-4">메뉴</th>
              <th className="py-3 pr-4">가격</th>
              <th className="py-3 pr-4">열량</th>
              <th className="py-3 pr-4">당류</th>
              <th className="py-3 pr-4">단백질</th>
              <th className="py-3 pr-4">상태</th>
              <th className="py-3 pr-4">수정</th>
            </tr>
          </thead>
          <tbody>
            {/* 메뉴 하나가 표의 한 줄(tr)이 된다. key는 줄마다 달라야 해서 id를 쓴다. */}
            {menus.map((menu) => (
              <tr key={menu.id} className="border-b border-line">
                <td className="py-3 pr-4">{menu.brand}</td>
                <td className="py-3 pr-4">{menu.name}</td>
                {/* toLocaleString: 천 단위마다 쉼표를 넣는다. */}
                <td className="py-3 pr-4">
                  {menu.price.toLocaleString("ko-KR")}원
                </td>
                <td className="py-3 pr-4">{menu.calories}kcal</td>
                <td className="py-3 pr-4">{menu.sugar_g}g</td>
                <td className="py-3 pr-4">{menu.protein_g}g</td>
                <td className="py-3 pr-4">
                  {/* 버튼 하나짜리 폼. 누르면 toggleSoldOut이 서버에서 실행된다. */}
                  <form action={toggleSoldOut}>
                    {/* 화면에는 안 보이는 칸. 어떤 메뉴인지 id를 같이 보낸다. */}
                    <input type="hidden" name="id" value={menu.id} />
                    {/* 지금 상태를 버튼 글자로 보여 준다. */}
                    <button type="submit" className="btn">
                      {menu.sold_out ? "품절" : "판매 중"}
                    </button>
                  </form>
                </td>
                <td className="py-3 pr-4">
                  {/* id에 ":"가 있어서 주소에 넣을 때 encodeURIComponent로 안전하게 바꾼다. */}
                  <Link
                    className="btn"
                    href={"/admin/menus/" + encodeURIComponent(menu.id)}
                  >
                    수정
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
