// 브라우저에서 움직이는 컴포넌트라는 표시. 확인창(confirm)은 브라우저에만 있다.
"use client";

// 메뉴 삭제 버튼. 한 번 더 물어보고 지운다.
import { useActionState } from "react";
import { deleteMenu } from "@/app/admin/actions";

// 부모가 넘겨주는 props의 모양
type deleteMenuButtonProps = {
  id: string;
  name: string;
};

export default function DeleteMenuButton({ id, name }: deleteMenuButtonProps) {
  const [message, formAction, isPending] = useActionState(deleteMenu, "");

  // 폼을 보내기 바로 전에 실행된다.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    // 확인 창에서 취소를 누르면 false가 온다. 그러면 폼을 보내지 않는다.
    if (!window.confirm(`${name} 메뉴를 삭제할까요? 되돌릴 수 없습니다.`)) {
      event.preventDefault();
    }
  }
  return (
    <div className="mt-4">
      <form action={formAction} onSubmit={handleSubmit}>
        {/* 어떤 메뉴를 지우는지 id를 같이 보낸다. */}
        <input type="hidden" name="id" value={id} />
        <button type="submit" className="btn text-bacon" disabled={isPending}>
          {isPending ? "삭제하는 중..." : "메뉴 삭제"}
        </button>
      </form>
      {/* 안내 문구가 있을 때만 보인다. */}
      {message && <p className="mt-3 font-semibold text-brand">{message}</p>}
    </div>
  );
}
