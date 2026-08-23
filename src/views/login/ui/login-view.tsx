"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { routes } from "@/shared/config/routes";
import { PHONE_CC } from "@/shared/config/env";
import { Screen } from "@/shared/ui/screen";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Logo } from "@/shared/ui/logo";
import { cn } from "@/shared/lib/cn";
import { GoogleButton, requestPhoneOtp, verifyPhoneOtp } from "@/features/auth";

const CODE_LEN = 6;

export function LoginView() {
  const router = useRouter();
  const [step, setStep] = useState<"input" | "code">("input");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [devCode, setDevCode] = useState<string | null>(null);

  const digits = phone.replace(/\D/g, "");
  const fullPhone = `${PHONE_CC}${digits}`;
  const success = () => router.push(routes.cabinet);

  async function onRequest() {
    setError(null);
    setLoading(true);
    try {
      const res = await requestPhoneOtp(fullPhone);
      setDevCode(res.devCode ?? null);
      if (res.devCode) setCode(res.devCode);
      setStep("code");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Не удалось отправить код");
    } finally {
      setLoading(false);
    }
  }

  async function onVerify() {
    setError(null);
    setLoading(true);
    try {
      await verifyPhoneOtp(fullPhone, code);
      success();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Неверный код");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <div className="px-6 pb-10 pt-9">
        <Logo size={44} className="mb-6" />

        {step === "input" && (
          <>
            <h1 className="text-[27px] font-extrabold leading-[1.15] tracking-[-0.02em]">
              Вход в px.kg
            </h1>
            <p className="mt-2 text-[15px] leading-snug text-ink-500">
              Войдите через Google или по номеру телефона.
            </p>

            <div className="mt-6">
              <GoogleButton onSuccess={success} onError={setError} />
            </div>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-line" />
              <div className="text-[13px] text-ink-400">или</div>
              <div className="h-px flex-1 bg-line" />
            </div>

            <Label>Номер телефона</Label>
            <div className="flex items-center gap-2">
              <span className="grid h-[54px] place-items-center rounded-2xl border border-line px-4 text-base font-semibold text-ink-500">
                {PHONE_CC}
              </span>
              <Input
                inputMode="numeric"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 12))}
                placeholder="555 12 34 56"
              />
            </div>
            <p className="mt-2 text-xs text-ink-400">Пришлём код подтверждения в WhatsApp</p>

            {error && <p className="mt-3 text-sm font-medium text-danger">{error}</p>}

            <Button
              size="lg"
              className="mt-4"
              disabled={digits.length < 9 || loading}
              onClick={onRequest}
            >
              {loading ? "Отправляем…" : "Получить код"}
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
          </>
        )}

        {step === "code" && (
          <>
            <button
              onClick={() => {
                setStep("input");
                setCode("");
                setError(null);
              }}
              className="mb-6 text-[15px] text-ink-500"
            >
              ← Изменить номер
            </button>
            <h1 className="text-[26px] font-extrabold tracking-[-0.02em]">Код из WhatsApp</h1>
            <p className="mt-2 text-[15px] text-ink-500">
              Отправили на {PHONE_CC} {digits}
            </p>

            <div className="relative mt-7">
              <div className="flex gap-2">
                {Array.from({ length: CODE_LEN }).map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      "grid h-14 flex-1 place-items-center rounded-2xl text-[22px] font-bold",
                      code.length === i
                        ? "border-2 border-brand text-ink"
                        : "border border-line bg-line-soft",
                    )}
                  >
                    {code[i] ?? ""}
                  </div>
                ))}
              </div>
              <input
                autoFocus
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={CODE_LEN}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, CODE_LEN))}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                aria-label="Код из WhatsApp"
              />
            </div>

            {devCode && (
              <p className="mt-3 text-[13px] text-ink-400">
                DEV: код {devCode} (dev-echo включён на сервере)
              </p>
            )}
            {error && <p className="mt-3 text-sm font-medium text-danger">{error}</p>}

            <Button
              size="lg"
              className="mt-7"
              disabled={code.length < CODE_LEN || loading}
              onClick={onVerify}
            >
              {loading ? "Проверяем…" : "Подтвердить"}
            </Button>

            <button
              onClick={onRequest}
              disabled={loading}
              className="mt-4 w-full text-center text-[15px] font-medium text-ink-500 disabled:opacity-50"
            >
              Отправить код повторно
            </button>
          </>
        )}
      </div>
    </Screen>
  );
}
