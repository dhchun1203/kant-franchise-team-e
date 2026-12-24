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
    <section>
      <h2>메뉴 관리</h2>
      <p>총 {total}개 메뉴</p>
      {/* 검색에 맞는 메뉴가 없을 때 */}
      {total === 0 && <p>검색 결과가 없습니다.</p>}
      <table>
        {/* 표 제목 줄 */}
        <thead>
          <tr>
            <th>브랜드</th>
            <th>메뉴</th>
            <th>가격</th>
            <th>열량</th>
            <th>당류</th>
            <th>단백질</th>
            <th>상태</th>
            <th>수정</th>
          </tr>
        </thead>
        <tbody>
          {/* 메뉴 하나가 표의 한 줄(tr)이 된다. key는 줄마다 달라야 해서 id를 쓴다. */}
          {menus.map((menu) => (
            <tr key={menu.id}>
              <td>{menu.brand}</td>
              <td>{menu.name}</td>
              {/* toLocalString: 천 단위마다 쉼표를 넣는다. */}
              <td>{menu.price.toLocaleString("ko-KR")}원</td>
              <td>{menu.calories}kcal</td>
              <td>{menu.sugar_g}g</td>
              <td>{menu.protein_g}g</td>
              <td>
                {/* 버튼 하나짜리 폼, 누르면 toggleSoldOut이 서버에서 실행된다. */}
                <form action={toggleSoldOut}>
                  {/* 화면에는 안 보이는 칸, 어떤 메뉴인지 id를 같이 보낸다. */}
                  <input type="hidden" name="id" value={menu.id} />
                  {/* 지금 상태를 버튼 글자로 보여 준다. */}
                  <button type="submit">
                    {menu.sold_out ? "품절" : "판매 중"}
                  </button>
                </form>
              </td>
              <td>
                {/* id에 ":"가 있어서 주소에 넣을 때 encodeURIComponent로 안전하게 바꾼다. */}
                <Link href={"/admin/menus/" + encodeURIComponent(menu.id)}>
                  수정
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
