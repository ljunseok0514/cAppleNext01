"use client";

import { signOut } from "next-auth/react";

export default function LogoutBtn(props) {
  return (
    <button
      onClick={() => {
        signOut();
      }}
    >로그아웃</button>
  );
}
