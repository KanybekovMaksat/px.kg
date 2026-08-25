"use client";

import * as React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Camera, Check, FileSpreadsheet, Instagram, Plus, QrCode } from "lucide-react";
import { routes } from "@/shared/config/routes";
import { PHONE_CC } from "@/shared/config/env";
import { requestPhoneOtp, verifyPhoneOtp } from "@/features/auth";
import { cn } from "@/shared/lib/cn";
import { Screen, StickyBar } from "@/shared/ui/screen";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import { Label } from "@/shared/ui/label";
import { Logo } from "@/shared/ui/logo";
import { StepDots } from "@/shared/ui/misc";

type Step = "auth" | "code" | "type" | "addr" | "about" | "fill" | "done";

const BIZ_TYPES = [
  { id: "retail", glyph: "👕", tint: "#e8e2d9", name: "Товары", hint: "Одежда, цветы, товары с ценой и наличием" },
  { id: "flowers", glyph: "✿", tint: "#fce7f3", name: "Цветы", hint: "Букеты с доставкой в день заказа" },
  { id: "beauty", glyph: "✂", tint: "#ede9fe", name: "Услуги", hint: "Красота, запись на время к мастеру" },
  { id: "expert", glyph: "◈", tint: "#e0e7ff", name: "Эксперт", hint: "Консультации, пакеты, заявки" },
];

const stepIndex: Record<Step, number> = {
  auth: 0,
  code: 0,
  type: 1,
  addr: 2,
  about: 3,
  fill: 4,
  done: 4,
};

export function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("auth");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [addr, setAddr] = useState("aigul");
  const [name, setName] = useState("Aigul Flowers");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [devCode, setDevCode] = useState<string | null>(null);

  const go = (s: Step) => setStep(s);
  const wizardStep = stepIndex[step];

  const fullPhone = `${PHONE_CC}${phone.replace(/\D/g, "")}`;

  async function onRequestCode() {
    setError(null);
    setLoading(true);
    try {
      const res = await requestPhoneOtp(fullPhone);
      setDevCode(res.devCode ?? null);
      if (res.devCode) setCode(res.devCode);
      go("code");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Не удалось отправить код");
    } finally {
      setLoading(false);
    }
  }

  async function onVerifyCode() {
    setError(null);
    setLoading(true);
    try {
      await verifyPhoneOtp(fullPhone, code);
      go("type");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Неверный код");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      {/* Progress bar for the multi-step part.
          The "fill" (Добавим товары) step is temporarily hidden — products are
          added manually later — so the wizard is 3 steps: type → addr → about. */}
      {["type", "addr", "about"].includes(step) && (
        <div className="px-5 pb-1 pt-5">
          <StepDots total={3} current={wizardStep} />
        </div>
      )}

      {step === "auth" && (
        <div className="px-6 py-10">
          <Logo size={44} className="mb-7" />
          <h1 className="text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em]">
            Соберите витрину
            <br />
            за 10 минут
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
              autoFocus
              inputMode="numeric"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 12))}
              placeholder="555 12 34 56"
              className="h-[58px] border-ink text-lg"
            />
          </div>
          {error && <p className="mt-3 text-sm font-medium text-danger">{error}</p>}
          <Button
            size="lg"
            className="mt-4"
            disabled={phone.replace(/\D/g, "").length < 9 || loading}
            onClick={onRequestCode}
          >
            {loading ? "Отправляем…" : "Получить код"}
          </Button>
          <p className="mt-5 text-center text-xs leading-relaxed text-ink-400">
            Нажимая кнопку, вы принимаете Пользовательское соглашение и Политику
            конфиденциальности
          </p>
        </div>
      )}

      {step === "code" && (
        <div className="px-6 py-10">
          <BackLink onClick={() => go("auth")} />
          <h1 className="text-[26px] font-extrabold tracking-[-0.02em]">Код из WhatsApp</h1>
          <p className="mt-2 text-[15px] text-ink-500">
            Отправили на {PHONE_CC} {phone || "555 12 34 56"}
          </p>
          <div className="relative mt-7">
            <div className="flex gap-2">
              {[0, 1, 2, 3, 4, 5].map((i) => (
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
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              aria-label="Код из WhatsApp"
            />
          </div>
          {devCode && (
            <div className="mt-3 text-[13px] text-ink-400">DEV: код {devCode}</div>
          )}
          {error && <p className="mt-3 text-sm font-medium text-danger">{error}</p>}
          <button
            onClick={onRequestCode}
            disabled={loading}
            className="mt-4 text-[13px] text-ink-400 disabled:opacity-50"
          >
            Отправить код повторно
          </button>
          <Button
            size="lg"
            className="mt-6"
            disabled={code.length < 6 || loading}
            onClick={onVerifyCode}
          >
            {loading ? "Проверяем…" : "Подтвердить"}
          </Button>
        </div>
      )}

      {step === "type" && (
        <div className="px-5 pb-10 pt-5">
          <h1 className="text-2xl font-extrabold leading-tight tracking-[-0.02em]">
            Чем вы занимаетесь?
          </h1>
          <p className="mt-2 text-[15px] text-ink-500">
            Выберите — настроим карточки под вас
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {BIZ_TYPES.map((b) => (
              <button
                key={b.id}
                onClick={() => go("addr")}
                className="flex min-h-[150px] flex-col justify-between rounded-[20px] border border-line p-4 text-left transition hover:border-brand hover:bg-brand-tint"
              >
                <div
                  className="grid h-14 w-14 place-items-center rounded-[16px] text-[26px]"
                  style={{ background: b.tint }}
                >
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
          <h1 className="text-2xl font-extrabold tracking-[-0.02em]">Адрес витрины</h1>
          <p className="mt-2 text-[15px] text-ink-500">
            Эту ссылку вы поставите в Instagram
          </p>
          <div className="mt-5 flex items-center rounded-2xl border border-success bg-white px-4 text-lg font-semibold">
            <input
              value={addr}
              onChange={(e) => setAddr(e.target.value.replace(/[^a-z0-9-]/g, ""))}
              className="h-[58px] flex-1 bg-transparent outline-none"
              aria-label="Адрес"
            />
            <span className="font-medium text-ink-400">.px.kg</span>
            <Check className="ml-2 h-5 w-5 text-success" />
          </div>
          <div className="mt-2.5 text-sm font-semibold text-success">
            Свободен — можно занять
          </div>
          <div className="mt-6 rounded-2xl bg-line-soft p-4">
            <div className="mb-2.5 text-[13px] font-semibold text-ink-600">
              Если адрес занят, предложим:
            </div>
            <div className="flex flex-wrap gap-2">
              {[`${addr || "aigul"}.kg`, `${addr || "aigul"}-flowers`, `${addr || "aigul"}bishkek`].map(
                (s) => (
                  <span
                    key={s}
                    className="rounded-pill border border-line bg-white px-3.5 py-2 text-sm font-medium"
                  >
                    {s}
                  </span>
                ),
              )}
            </div>
          </div>
          <Button size="lg" className="mt-6" onClick={() => go("about")}>
            Занять адрес
          </Button>
          {/* NOTE: next step is "about", then straight to "done" — the "fill"
              (Добавим товары) step is hidden for now (see below). */}
        </div>
      )}

      {step === "about" && (
        <div className="px-5 pb-10 pt-5">
          <h1 className="text-2xl font-extrabold tracking-[-0.02em]">О бизнесе</h1>
          <p className="mt-2 text-[15px] text-ink-500">Обязательно только название</p>
          <div className="mt-5 flex flex-col gap-4">
            <div>
              <Label>
                Название <span className="text-danger">*</span>
              </Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <Label>Логотип</Label>
              <div className="flex items-center gap-3">
                <button className="grid h-16 w-16 place-items-center rounded-full border border-dashed border-line bg-line-soft text-2xl text-ink-400">
                  <Plus className="h-5 w-5" />
                </button>
                <div className="text-[13px] leading-snug text-ink-500">
                  Круглый, от 200×200.
                  <br />
                  Можно пропустить.
                </div>
              </div>
            </div>
            <div>
              <Label>Описание</Label>
              <Textarea placeholder="Букеты и композиции, доставка по Бишкеку" />
            </div>
          </div>
          <Button size="lg" className="mt-6" onClick={() => go("done")}>
            Далее
          </Button>
          <button
            onClick={() => go("done")}
            className="mt-2 grid h-12 w-full place-items-center text-[15px] font-medium text-ink-500"
          >
            Пропустить
          </button>
        </div>
      )}

      {step === "fill" && (
        <div className="px-5 pb-10 pt-5">
          <h1 className="text-2xl font-extrabold tracking-[-0.02em]">Добавим товары</h1>
          <p className="mt-2 text-[15px] text-ink-500">Выберите, как удобнее</p>
          <div className="mt-5 flex flex-col gap-3">
            <FillOption
              highlight
              icon={<Instagram className="h-[22px] w-[22px]" />}
              title="Импорт из Instagram"
              desc="Подтянем фото и подписи — цены проставите потом"
              onClick={() => go("done")}
            />
            <FillOption
              icon={<FileSpreadsheet className="h-[22px] w-[22px]" />}
              title="Загрузить Excel"
              desc="По шаблону — скачать файл"
              onClick={() => go("done")}
            />
            <FillOption
              icon={<Plus className="h-[22px] w-[22px]" />}
              title="Добавить вручную"
              desc="Первый товар за 30 секунд"
              onClick={() => go("done")}
            />
          </div>
          <button
            onClick={() => go("done")}
            className="mt-3.5 grid h-12 w-full place-items-center text-[15px] font-medium text-ink-500"
          >
            Позже — сразу к ссылке
          </button>
        </div>
      )}

      {step === "done" && (
        <div className="flex min-h-full flex-col px-6 py-11 text-center">
          <div className="mx-auto mb-5 grid h-[72px] w-[72px] place-items-center rounded-full bg-[#00c951] text-white">
            <Check className="h-9 w-9" strokeWidth={2.5} />
          </div>
          <h1 className="text-[27px] font-extrabold leading-tight tracking-[-0.02em]">
            Витрина
            <br />
            опубликована
          </h1>
          <p className="mt-2.5 text-[15px] text-ink-500">
            Ставьте ссылку в Instagram-био
          </p>
          <div className="mt-6 flex flex-col items-center gap-4 rounded-[22px] border border-line p-[22px]">
            <div className="text-xl font-bold text-brand">{addr || "aigul"}.px.kg</div>
            <div className="grid h-[132px] w-[132px] place-items-center rounded-[10px] bg-line-soft text-ink-300">
              <QrCode className="h-24 w-24" strokeWidth={1} />
            </div>
            <div className="text-xs text-ink-400">QR для визиток и витрины магазина</div>
          </div>
          <Button size="lg" className="mt-5" onClick={() => router.push(routes.shop("aigul"))}>
            Открыть витрину
          </Button>
          <button
            onClick={() => router.push(routes.cabinet)}
            className="mt-4 text-[15px] font-medium text-ink-500"
          >
            В кабинет
          </button>
        </div>
      )}
    </Screen>
  );
}

function BackLink({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="mb-6 flex items-center gap-1.5 text-[15px] text-ink-500"
    >
      <ArrowLeft className="h-4 w-4" /> Назад
    </button>
  );
}

function FillOption({
  icon,
  title,
  desc,
  highlight,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  highlight?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-3.5 rounded-[20px] border p-[18px] text-left transition",
        highlight
          ? "border-brand bg-brand-tint hover:bg-brand-soft"
          : "border-line hover:border-ink-400",
      )}
    >
      <div
        className={cn(
          "grid h-[52px] w-[52px] flex-none place-items-center rounded-[15px]",
          highlight ? "bg-brand text-white" : "bg-line-soft text-ink",
        )}
      >
        {icon}
      </div>
      <div>
        <div className="text-[17px] font-bold">{title}</div>
        <div className="mt-0.5 text-[13px] leading-snug text-ink-500">{desc}</div>
      </div>
    </button>
  );
}
