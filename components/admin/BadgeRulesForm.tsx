// 브라우저에서 움직이는 컴포넌트라는 표시
"use client";

// 배지 기준을 고치는 폼. 저장하면 모든 메뉴의 배지가 새 기준으로 바뀐다.
import { useActionState } from "react";
import { updateBadgeRulse } from "@/app/admin/actions";
import type { BadgeRules } from "@/lib/types";

// 부모가 넘겨주는 props의 모양
type BadgeRulesFormProps = {
  rules: BadgeRules;
};

export default function BadgeRulseForm({ rules }: BadgeRulesFormProps) {
  // message: 안내 문구, formAction: 폼에 연결할 함수, isPending: 저장하는 중인지
  const [message, formAction, isPending] = useActionState(updateBadgeRulse, "");

  return (
    <section className="box">
      <h2 className="mb-4 text-2xl">배지 기준</h2>
      <form action={formAction} className="grid sm:grid-cols-3 gap-3">
        {/* name은 DB 칸 이름과 같게 둔다. updateBadgeRules가 이 이름으로 값을 꺼낸다. */}
        <div>
          <label className="field">
            저당: 당류(g) 이하{" "}
            <input
              className="input"
              type="number"
              name="low_sugar_max"
              min="0"
              step="any"
              required
              defaultValue={rules.low_sugar_max}
            />
          </label>
        </div>
        <div>
          <label className="field">
            고단백: 단백질(g) 이상{" "}
            <input
              className="input"
              type="number"
              name="high_protein_min"
              min="0"
              step="any"
              required
              defaultValue={rules.high_protein_min}
            />
          </label>
        </div>
        <div>
          <label className="field">
            저칼로리: 열량(kcal) 이하{" "}
            <input
              className="input"
              type="number"
              name="low_calorie_max"
              min="0"
              step="any"
              required
              defaultValue={rules.low_calorie_max}
            />
          </label>
        </div>
        {/* 저장하는 중에는 버튼을 막아 두 번 눌리지 않게 한다. */}
        <button
          type="submit"
          className="btn-main justify-self-start"
          disabled={isPending}
        >
          {isPending ? "저장하는 중..." : "저장"}
        </button>
      </form>
      {/* 안내 문구가 있을 때만 보인다. */}
      {message && <p className="mt-3 font-semibold text-brand">{message}</p>}
    </section>
  );
}
