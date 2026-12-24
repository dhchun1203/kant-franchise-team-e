// 메뉴 관리 표. 메뉴 목록을 받아 한 줄씩 그린다.
import { Menu } from "@/lib/types";

// 부모가 넘겨주는 props의 모양
type MenuTableProps = {
  menus: Menu[];
};

export default function MenuTable({ menus }: MenuTableProps) {
  return (
    <section>
      <h2>메뉴 관리</h2>
      <p>총 {menus.length}개 메뉴</p>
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
              {/* sold_out이 true면 품절 */}
              <td>{menu.sold_out ? "품절" : "판매 중"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
