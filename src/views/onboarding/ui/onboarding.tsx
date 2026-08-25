"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, Plus, QrCode } from "lucide-react";
import { routes } from "@/shared/config/routes";
import { PHONE_CC } from "@/shared/config/env";
import { requestPhoneOtp, verifyPhoneOtp } from "@/features/auth";
import { useSession } from "@/entities/session";
import { checkUsername, createShop, useMyShop, type CreateShopInput } from "@/entities/shop";
import { cn } from "@/shared/lib/cn";
import { Screen } from "@/shared/ui/screen";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import { Label } from "@/shared/ui/label";
import { Logo } from "@/shared/ui/logo";
import { StepDots } from "@/shared/ui/misc";

type Step = "auth" | "code" | "type" | "addr" | "about" | "done";
type Kind = CreateShopInput["kind"];

const BIZ_TYPES: { id: Kind; glyph: string; tint: string; name: string; hint: string }[] = [
  { id: "retail", glyph: "👕", tint: "#e8e2d9", name: "Товары", hint: "Одежда, товары с ценой и наличием" },
  { id: "flowers", glyph: "✿", tint: "#fce7f3", name: "Цветы", hint: "Букеты с доставкой в день заказа" },
  { id: "beauty", glyph: "✂", tint: "#ede9fe", name: "Услуги", hint: "Красота, запись на время к мастеру" },
  { id: "expert", glyph: "◈", tint: "#e0e7ff", name: "Эксперт", hint: "Консультации, пакеты, заявки" },
];

const stepIndex: Record<Step, number> = {
  auth: 0, code: 0, type: 1, addr: 2, about: 3, done: 3,
};

type UStatus = { s: "idle" | "checking" | "ok" | "bad"; reason?: string };

export function Onboarding() {
  const router = useRouter();
  const authed = useSession((s) => !!s.accessToken);
  const setMyShop = useMyShop((s) => s.setShop);

  const [step, setStep] = useState<Step>("auth");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [devCode, setDevCode] = useState<string | null>(null);

  const [kind, setKind] = useState<Kind>("retail");
  const [username, setUsername] = useState("");
  const [title, setTitle] = useState("");
  const [waPhone, setWaPhone] = useState("");
  const [description, setDescription] = useState("");
  const [ustatus, setUstatus] = useState<UStatus>({ s: "idle" });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Already signed in (e.g. via Google earlier) → skip the phone steps.
  useEffect(() => {
    if (authed) setStep((s) => (s === "auth" || s === "code" ? "type" : s));
  }, [authed]);

  const go = (s: Step) => { setError(null); setStep(s); };
  const wizardStep = stepIndex[step];
  const fullPhone = `${PHONE_CC}${phone.replace(/\D/g, "")}`;

  async function onRequestCode() {
    setError(null); setLoading(true);
    try {
      const res = await requestPhoneOtp(fullPhone);
      setDevCode(res.devCode ?? null);
      if (res.devCode) setCode(res.devCode);
      go("code");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Не удалось отправить код");
    } finally { setLoading(false); }
  }

  async function onVerifyCode() {
    setError(null); setLoading(true);
    try {
      await verifyPhoneOtp(fullPhone, code);
      go("type");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Неверный код");
    } finally { setLoading(false); }
  }

  // Debounced username availability check.
  const checkTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  function onUsernameChange(raw: string) {
    const v = raw.replace(/[^a-z0-9-]/g, "").toLowerCase();
    setUsername(v);
    setUstatus(v.length < 3 ? { s: "idle" } : { s: "checking" });
    if (checkTimer.current) clearTimeout(checkTimer.current);
    if (v.length < 3) return;
    checkTimer.current = setTimeout(async () => {
      try {
        const r = await checkUsername(v);
        setUstatus(r.available ? { s: "ok" } : { s: "bad", reason: r.reason });
      } catch {
        setUstatus({ s: "bad", reason: "Не удалось проверить адрес" });
      }
    }, 400);
  }

  async function onCreateShop() {
    setError(null); setLoading(true);
    try {
      const wa = waPhone.replace(/\D/g, "");
      const shop = await createShop({
        username,
        kind,
        title: title.trim(),
        whatsapp: wa ? `${PHONE_CC}${wa}` : undefined,
        description: description.trim() || undefined,
      });
      setMyShop(shop);
      go("done");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Не удалось создать магазин");
    } finally { setLoading(false); }
  }

  const shopUrl = username ? `${username}.px.kg` : "ваш-магазин.px.kg";

  return (
    <Screen>
      {["type", "addr", "about"].includes(step) && (
        <div className="px-5 pb-1 pt-5">
          <StepDots total={3} current={wizardStep} />
        </div>
      )}

      {step === "auth" && (
        <div className="px-6 py-10">
          <Logo size={44} className="mb-7" />
          <h1 className="text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em]">
            Соберите витрину<br />за 10 минут
          </h1>
          <p className="mt-2.5 text-[15px] leading-snug text-ink-500">
            Введите номер телефона — вышлем код подтверждения.
          </p>
          <Label className="mt-8">Номер телефона</Label>
          <div className="flex items-center gap-2">
            <span className="grid h-[58px] place-items-center rounded-2xl border border-ink px-4 text-lg font-semibold text-ink-500">
              {PHONE_CC}
            </span>
            <Input
              autoFocus inputMode="numeric" value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 12))}
              placeholder="555 12 34 56" className="h-[58px] border-ink text-lg"
            />
          </div>
          {error && <p className="mt-3 text-sm font-medium text-danger">{error}</p>}
          <Button size="lg" className="mt-4" disabled={phone.replace(/\D/g, "").length < 9 || loading} onClick={onRequestCode}>
            {loading ? "Отправляем…" : "Получить код"}
          </Button>
          <p className="mt-5 text-center text-xs leading-relaxed text-ink-400">
            Нажимая кнопку, вы принимаете Пользовательское соглашение и Политику конфиденциальности
          </p>
        </div>
      )}

      {step === "code" && (
        <div className="px-6 py-10">
          <BackLink onClick={() => go("auth")} />
          <h1 className="text-[26px] font-extrabold tracking-[-0.02em]">Код из WhatsApp</h1>
          <p className="mt-2 text-[15px] text-ink-500">Отправили на {PHONE_CC} {phone || "555 12 34 56"}</p>
          <div className="relative mt-7">
            <div className="flex gap-2">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className={cn("grid h-14 flex-1 place-items-center rounded-2xl text-[22px] font-bold",
                  code.length === i ? "border-2 border-brand text-ink" : "border border-line bg-line-soft")}>
                  {code[i] ?? ""}
                </div>
              ))}
            </div>
            <input autoFocus inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0" aria-label="Код из WhatsApp" />
          </div>
          {devCode && <div className="mt-3 text-[13px] text-ink-400">DEV: код {devCode}</div>}
          {error && <p className="mt-3 text-sm font-medium text-danger">{error}</p>}
          <button onClick={onRequestCode} disabled={loading} className="mt-4 text-[13px] text-ink-400 disabled:opacity-50">
            Отправить код повторно
          </button>
          <Button size="lg" className="mt-6" disabled={code.length < 6 || loading} onClick={onVerifyCode}>
            {loading ? "Проверяем…" : "Подтвердить"}
          </Button>
        </div>
      )}

      {step === "type" && (
        <div className="px-5 pb-10 pt-5">
          <h1 className="text-2xl font-extrabold leading-tight tracking-[-0.02em]">Чем вы занимаетесь?</h1>
          <p className="mt-2 text-[15px] text-ink-500">Выберите — настроим карточки под вас</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {BIZ_TYPES.map((b) => (
              <button key={b.id} onClick={() => { setKind(b.id); go("addr"); }}
                className={cn("flex min-h-[150px] flex-col justify-between rounded-[20px] border p-4 text-left transition",
                  kind === b.id ? "border-brand bg-brand-tint" : "border-line hover:border-brand hover:bg-brand-tint")}>
                <div className="grid h-14 w-14 place-items-center rounded-[16px] text-[26px]" style={{ background: b.tint }}>
                  {b.glyph}
                </div>
                <div>
                  <div className="text-base font-bold leading-tight">{b.name}</div>
                  <div className="mt-1 text-xs leading-snug text-ink-500">{b.hint}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === "addr" && (
        <div className="px-5 pb-10 pt-5">
          <BackLink onClick={() => go("type")} />
          <h1 className="text-2xl font-extrabold tracking-[-0.02em]">Адрес витрины</h1>
          <p className="mt-2 text-[15px] text-ink-500">Эту ссылку вы поставите в Instagram</p>
          <div className={cn("mt-5 flex items-center rounded-2xl border bg-white px-4 text-lg font-semibold",
            ustatus.s === "ok" ? "border-success" : ustatus.s === "bad" ? "border-danger" : "border-line")}>
            <input value={username} onChange={(e) => onUsernameChange(e.target.value)}
              className="h-[58px] flex-1 bg-transparent outline-none" placeholder="aigul" aria-label="Адрес" autoFocus />
            <span className="font-medium text-ink-400">.px.kg</span>
            {ustatus.s === "ok" && <Check className="ml-2 h-5 w-5 text-success" />}
          </div>
          <div className="mt-2.5 text-sm font-semibold">
            {ustatus.s === "checking" && <span className="text-ink-400">Проверяем…</span>}
            {ustatus.s === "ok" && <span className="text-success">Свободен — можно занять</span>}
            {ustatus.s === "bad" && <span className="text-danger">{ustatus.reason || "Адрес занят"}</span>}
            {ustatus.s === "idle" && <span className="text-ink-400">Минимум 3 символа: a–z, 0–9, дефис</span>}
          </div>
          {error && <p className="mt-3 text-sm font-medium text-danger">{error}</p>}
          <Button size="lg" className="mt-6" disabled={ustatus.s !== "ok"} onClick={() => go("about")}>
            Занять адрес
          </Button>
        </div>
      )}

      {step === "about" && (
        <div className="px-5 pb-10 pt-5">
          <BackLink onClick={() => go("addr")} />
          <h1 className="text-2xl font-extrabold tracking-[-0.02em]">О бизнесе</h1>
          <p className="mt-2 text-[15px] text-ink-500">Название и WhatsApp для заказов</p>
          <div className="mt-5 flex flex-col gap-4">
            <div>
              <Label>Название <span className="text-danger">*</span></Label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Aigul Flowers" autoFocus />
            </div>
            <div>
              <Label>WhatsApp для заказов <span className="text-danger">*</span></Label>
              <div className="flex items-center gap-2">
                <span className="grid h-[54px] place-items-center rounded-2xl border border-line px-4 text-base font-medium text-ink-500">
                  {PHONE_CC}
                </span>
                <Input inputMode="numeric" value={waPhone}
                  onChange={(e) => setWaPhone(e.target.value.replace(/\D/g, "").slice(0, 12))}
                  placeholder="555 12 34 56" />
              </div>
            </div>
            <div>
              <Label>Описание</Label>
              <Textarea value={description} onChange={(e) => setDescription(e.target.value)}
                placeholder="Букеты и композиции, доставка по Бишкеку" />
            </div>
          </div>
          {error && <p className="mt-3 text-sm font-medium text-danger">{error}</p>}
          <Button size="lg" className="mt-6"
            disabled={loading || title.trim().length < 1 || waPhone.replace(/\D/g, "").length < 9}
            onClick={onCreateShop}>
            {loading ? "Создаём витрину…" : "Опубликовать витрину"}
          </Button>
        </div>
      )}

      {step === "done" && (
        <div className="flex min-h-full flex-col px-6 py-11 text-center">
          <div className="mx-auto mb-5 grid h-[72px] w-[72px] place-items-center rounded-full bg-[#00c951] text-white">
            <Check className="h-9 w-9" strokeWidth={2.5} />
          </div>
          <h1 className="text-[27px] font-extrabold leading-tight tracking-[-0.02em]">Витрина<br />опубликована</h1>
          <p className="mt-2.5 text-[15px] text-ink-500">Ставьте ссылку в Instagram-био</p>
          <div className="mt-6 flex flex-col items-center gap-4 rounded-[22px] border border-line p-[22px]">
            <div className="text-xl font-bold text-brand">{shopUrl}</div>
            <div className="grid h-[132px] w-[132px] place-items-center rounded-[10px] bg-line-soft text-ink-300">
              <QrCode className="h-24 w-24" strokeWidth={1} />
            </div>
            <div className="text-xs text-ink-400">QR для визиток и витрины магазина</div>
          </div>
          <a href={`https://${shopUrl}`} target="_blank" rel="noreferrer"
            className="mt-5 grid h-[52px] place-items-center rounded-2xl bg-brand text-[15px] font-semibold text-white">
            Открыть витрину
          </a>
          <button onClick={() => router.push(routes.cabinet)} className="mt-4 text-[15px] font-medium text-ink-500">
            В кабинет
          </button>
        </div>
      )}
    </Screen>
  );
}

function BackLink({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="mb-6 flex items-center gap-1.5 text-[15px] text-ink-500">
      <ArrowLeft className="h-4 w-4" /> Назад
    </button>
  );
}
