"use client";

import { signIn } from "next-auth/react";

export default function LoginBtn(props) {
  return (
    <button
      onClick={() => {
        signIn();
      }}
    >
      로그인
    </button>
  );
}
