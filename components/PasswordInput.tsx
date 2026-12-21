"use client";

import { useState } from "react";

export default function PasswordInput() {
  const [visible, setVisible] = useState(false);

  return (
    <span className="relative block">
      <input
        className="auth-input pr-14"
        type={visible ? "text" : "password"}
        name="password"
        autoComplete="current-password"
        placeholder="••••••••••••"
      />
      <button
        aria-label={visible ? "Masquer le mot de passe" : "Afficher le mot de passe"}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] font-semibold text-[#0b856c]"
        onClick={() => setVisible((current) => !current)}
        type="button"
      >
        {visible ? "Masquer" : "Afficher"}
      </button>
    </span>
  );
}
