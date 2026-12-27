// 브라우저에서 움직이는 컴포넌트라는 표시. useActionState를 쓰려면 필요하다.
"use client";

import { useActionState } from "react";
import { updateMenu } from "@/app/admin/actions";
import { NUTRIENTS } from "@/lib/nutrition";
import { Menu } from "@/lib/types";

// 부모가 넘겨주는 props의 모양
type MenuEditorProps = {
  menu: Menu;
};

export default function MenuEditor({ menu }: MenuEditorProps) {
  // message: updateMenu가 돌려준 안내 문구 (처음에는 빈 글자)
  // formACtion: 폼에 연결할 함수, isPending: 저장하는 중이면 true
  const [message, formAction, isPending] = useActionState(updateMenu, "");

  return (
    <div>
      <p>
        {menu.brand} / {menu.name}
      </p>

      {/* 저장 버튼을 누르면 formAction이 실행된다. */}
      <form action={formAction}>
        {/* 화면에는 안 보이는 칸. 어떤 메뉴를 고치는지 id를 같이 보낸다. */}
        <input type="hidden" name="id" value={menu.id} />

        <div>
          <label>
            가격(원){" "}
            {/* defaultValue: 지금 값을 처음 값으로 넣어 둔다. min: 0보다 작은 수는 못 넣는다. */}
            <input
              type="number"
              name="price"
              min="0"
              required
              defaultValue={menu.price}
            />
          </label>
        </div>

        {/* 영양 7칸은 NUTRIENTS 목록으로 한 번에 만든다. name이 DB 칸 이름과 같다. */}
        {NUTRIENTS.map((nutrient) => (
          <div key={nutrient.key}>
            <label>
              {nutrient.label}({nutrient.unit}){" "}
              {/* step="any": 소수점도 넣을 수 있다. */}
              <input
                type="number"
                name={nutrient.key}
                min="0"
                step="any"
                required
                defaultValue={menu[nutrient.key]}
              />
            </label>
          </div>
        ))}

        <div>
          <label>
            {/* 체크박스의 처음 값은 defaultChecked로 넣는다. */}
            <input
              type="checkbox"
              name="sold_out"
              defaultChecked={menu.sold_out}
            />{" "}
            품절
          </label>
        </div>

        <button type="submit" disabled={isPending}>
          {isPending ? "저장하는 중..." : "저장"}
        </button>
      </form>

      {/* 안내 문구가 있을 때만 보인다. */}
      {message && <p>{message}</p>}
    </div>
  );
}
