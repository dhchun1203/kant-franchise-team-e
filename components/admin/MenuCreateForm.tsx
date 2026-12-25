// 브라우저에서 움직이는 컴포넌트라는 표시
"use client";

// 새 메뉴를 등록하는 폼
import { useActionState } from "react";
import { createMenu } from "@/app/admin/actions";
import { NUTRIENTS } from "@/lib/nutrition";

// 부모가 넘겨주는 props의 모양
type MenuCreateFormProps = {
  // 이미 있는 브랜드와 분류 이름들. 입력할 때 추천으로 보여준다.
  brands: string[];
  categories: string[];
};

export default function MenuCreateForm({
  brands,
  categories,
}: MenuCreateFormProps) {
  // message: 안내 문구, formAction: 폼에 연결할 함수, isPending: 저장하는 중인지
  const [message, formAction, isPending] = useActionState(createMenu, "");

  return (
    <div>
      <form action={formAction}>
        <div>
          <label>
            브랜드 {/* list에 datalist의 id를 적으면 추천 목록이 뜬다. */}
            <input name="brand" list="brand-list" required />
          </label>
          <datalist id="brand-list">
            {brands.map((brand) => (
              <option key={brand} value={brand} />
            ))}
          </datalist>
        </div>

        <div>
          <label>
            분류 <input name="category" list="category-list" required />
          </label>
          <datalist id="category-list">
            {categories.map((category) => (
              <option key={category} value={category} />
            ))}
          </datalist>
        </div>

        <div>
          <label>
            이름 <input name="name" required />
          </label>
        </div>

        <div>
          <label>
            이미지 주소 {/* type="url": 주소 모양이 아니면 제출을 막는다. */}
            <input
              type="url"
              name="image_url"
              placeholder="https://"
              required
            />
          </label>
        </div>

        <div>
          <label>
            가격(원) <input type="number" name="price" min="0" required />
          </label>
        </div>

        {/* 영양 7칸. 수정 폼과 같은 방식이고, 처음 값은 0으로 둔다. */}
        {NUTRIENTS.map((nutrient) => (
          <div key={nutrient.key}>
            <label>
              {nutrient.label}({nutrient.unit}){" "}
              <input
                type="number"
                name={nutrient.key}
                min="0"
                step="any"
                required
                defaultValue={0}
              />
            </label>
          </div>
        ))}

        {/* 저장하는 중에는 버튼을 막아 두 번 등록되지 않게 한다. */}
        <button type="submit" disabled={isPending}>
          {isPending ? "등록하는 중..." : "등록"}
        </button>
      </form>

      {/* 안내 문구가 있을 때만 보인다 */}
      {message && <p>{message}</p>}
    </div>
  );
}
