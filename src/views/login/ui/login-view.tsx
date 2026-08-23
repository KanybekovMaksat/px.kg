"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { routes } from "@/shared/config/routes";
import { Screen } from "@/shared/ui/screen";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Logo } from "@/shared/ui/logo";

function GoogleMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24s.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export function LoginView() {
  const router = useRouter();
  const [value, setValue] = useState("");

  return (
    <Screen>
      <div className="px-6 pb-10 pt-9">
        <Logo size={44} className="mb-6" />
        <h1 className="text-[27px] font-extrabold leading-[1.15] tracking-[-0.02em]">
          Вход в px.kg
        </h1>
        <p className="mt-2 text-[15px] leading-snug text-ink-500">
          Один экран для входа и регистрации — определим сами.
        </p>

        <button
          onClick={() => router.push(routes.cabinet)}
          className="mt-6 flex h-14 w-full items-center justify-center gap-3 rounded-2xl border border-line bg-white text-base font-semibold hover:bg-[#fafafa]"
        >
          <GoogleMark /> Продолжить через Google
        </button>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-line" />
          <div className="text-[13px] text-ink-400">или</div>
          <div className="h-px flex-1 bg-line" />
        </div>

        <Label>Телефон или email</Label>
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="aigul.flowers@gmail.com"
          className="border-ink"
        />
        <p className="mt-2 text-xs text-ink-400">
          Определим сами: номер → SMS-код, email → пароль
        </p>
        <Button size="lg" className="mt-4" onClick={() => router.push(routes.cabinet)}>
          Продолжить
        </Button>

        <div className="mt-5 text-center">
          <Link href={routes.create} className="text-[15px] font-medium text-brand">
            Создать новую витрину
          </Link>
        </div>
        <p className="mt-6 text-center text-xs leading-relaxed text-ink-400">
          Продолжая, вы принимаете Пользовательское соглашение и Политику
          конфиденциальности
        </p>
      </div>
    </Screen>
  );
}
