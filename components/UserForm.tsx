"use client";

import { useActionState } from "react";
import { User } from "@/lib/types";

type UserFormProps = {
  action: (_prev: string, formData: FormData) => Promise<string>;
  user?: User; // 기존 회원, 마이페이지에서 들어오는 경우
};

export default function UserForm({ action, user }: UserFormProps) {
  const [state, formAction, pending] = useActionState(action, "");
  return (
    <form action={formAction} className="flex">
      {/* user값이 있으면(이미 회원이고 정보 수정 혹은 삭제) */}
      {user && <input type="hidden" name="id" value={user.user_id} />}
      <div>
        <label>
          이름{" "}
          <input
            name="name"
            required
            defaultValue={user?.user_name}
            minLength={2}
            maxLength={20}
          ></input>
          <span>(2~20자 내외)</span>
        </label>
      </div>
      <div>
        <label>
          이메일{" "}
          <input
            name="email"
            type="email"
            required
            defaultValue={user?.email}
          ></input>
        </label>
      </div>
      <div>
        <label>
          연락처{" "}
          <input name="phone" type="tel" defaultValue={user?.phone ?? ""} />
        </label>
      </div>
      <div>
        <label>
          주소{" "}
          <input
            name="address"
            type="text"
            defaultValue={user?.address ?? ""}
          />
        </label>
      </div>
      {/* 기존 회원이면 비밀번호 변경 */}
      {user && (
        <div>
          <div>
            <label>
              기존 비밀번호{" "}
              <input name="currentPw" type="password" minLength={4}></input>
            </label>
          </div>
          <div>
            <label>
              새 비밀번호{" "}
              <input name="newPw" type="password" minLength={4}></input>
              <span>(4자 이상)</span>
            </label>
          </div>
          <div>
            <label>
              새 비밀번호 확인{" "}
              <input name="newPwChk" type="password" minLength={4}></input>
            </label>
          </div>
        </div>
      )}
      {/* 신규 회원이면 비밀번호 생성 */}
      {!user && (
        <div>
          <div>
            <label>
              비밀번호{" "}
              <input
                name="password"
                required
                type="password"
                minLength={4}
              ></input>
              <span>(4자 이상)</span>
            </label>
          </div>
          <div>
            <label>
              비밀번호 확인{" "}
              <input
                name="pwChk"
                required
                type="password"
                minLength={4}
              ></input>
            </label>
          </div>
        </div>
      )}
      <button type="submit" disabled={pending}>
        {/* pending 즉 처리중일 시 버튼 비활성화 */}
        {pending ? "처리중입니다." : user ? "정보 수정" : "회원 가입"}
      </button>
      {/* 서버 반환 메시지(회원가입 완료, 정보수정 완료 등) 출력 */}
      <p>{state}</p>
    </form>
  );
}
