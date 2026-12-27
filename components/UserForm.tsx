// 브라우저에서 움직이는 컴포넌트라는 표시
"use client";

import { useActionState } from "react";
import { User } from "@/lib/types";

// 부모가 넘겨주는 props의 모양
type UserFormProps = {
  action: (_prev: string, formData: FormData) => Promise<string>;
  user?: User; // 기존 회원, 마이페이지에서 들어오는 경우
};

export default function UserForm({ action, user }: UserFormProps) {
  // state: 결과, formAction: 폼에 연결할 함수, 세 번째: 처리 중인지
  const [state, formAction, pending] = useActionState(action, "");
  return (
    <form action={formAction} className="flex flex-col gap-5">
      {/* user값이 있으면(이미 회원이고 정보 수정 혹은 삭제) */}
      {user && <input type="hidden" name="id" value={user.user_id} />}
      <div>
        <label className="field">
          이름{" "}
          <input
            className="input"
            name="name"
            required
            defaultValue={user?.user_name}
            minLength={2}
            maxLength={20}
          ></input>
          <span className="text-sm font-normal">(2~20자 내외)</span>
        </label>
      </div>
      <div>
        <label className="field">
          이메일{" "}
          <input
            className="input"
            name="email"
            type="email"
            required
            defaultValue={user?.email}
          ></input>
        </label>
      </div>
      <div>
        <label className="field">
          연락처{" "}
          <input
            className="input"
            name="phone"
            type="tel"
            defaultValue={user?.phone ?? ""}
          />
        </label>
      </div>
      <div>
        <label className="field">
          주소{" "}
          <input
            className="input"
            name="address"
            type="text"
            defaultValue={user?.address ?? ""}
          />
        </label>
      </div>
      {/* 기존 회원이면 비밀번호 변경 */}
      {user && (
        <div className="flex flex-col gap-5">
          <div>
            <label className="field">
              기존 비밀번호{" "}
              <input
                className="input"
                name="currentPw"
                type="password"
                minLength={4}
              ></input>
            </label>
          </div>
          <div>
            <label className="field">
              새 비밀번호{" "}
              <input
                className="input"
                name="newPw"
                type="password"
                minLength={4}
              ></input>
              <span className="text-sm font-normal">(4자 이상)</span>
            </label>
          </div>
          <div>
            <label className="field">
              새 비밀번호 확인{" "}
              <input
                className="input"
                name="newPwChk"
                type="password"
                minLength={4}
              ></input>
            </label>
          </div>
        </div>
      )}
      {/* 신규 회원이면 비밀번호 생성 */}
      {!user && (
        <div className="flex flex-col gap-5">
          <div>
            <label className="field">
              비밀번호{" "}
              <input
                className="input"
                name="password"
                required
                type="password"
                minLength={4}
              ></input>
              <span className="text-sm font-normal">(4자 이상)</span>
            </label>
          </div>
          <div>
            <label className="field">
              비밀번호 확인{" "}
              <input
                className="input"
                name="pwChk"
                required
                type="password"
                minLength={4}
              ></input>
            </label>
          </div>
        </div>
      )}
      {/* 처리 중에는 버튼을 막아 두 번 눌리지 않게 한다 */}
      <button type="submit" disabled={pending} className="btn-main">
        {/* pending 즉 처리중일 시 버튼 비활성화 */}
        {pending ? "처리중입니다." : user ? "정보 수정" : "회원 가입"}
      </button>
      {/* 서버 반환 메시지(회원가입 완료, 정보수정 완료 등) 출력 */}
      <p className="font-semibold text-brand">{state}</p>
    </form>
  );
}
