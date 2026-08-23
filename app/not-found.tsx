import Link from "next/link";
import { routes } from "@/shared/config/routes";
import { Screen } from "@/shared/ui/screen";
import { Button } from "@/shared/ui/button";

export const metadata = { title: "Страница не найдена" };

export default function NotFound() {
  return (
    <Screen>
      <div className="px-6 py-20 text-center">
        <div className="text-[56px] font-extrabold tracking-[-0.04em] text-line">
          px.kg
        </div>
        <h1 className="mt-5 text-2xl font-extrabold leading-tight tracking-[-0.02em]">
          Витрины
          <br />с таким адресом нет
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-500">
          Проверьте, нет ли опечатки в ссылке, или откройте каталог витрин.
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link href={routes.home}>Открыть каталог</Link>
        </Button>
        <Link
          href={routes.business}
          className="mt-4 inline-block text-[15px] font-medium text-ink-500"
        >
          Занять адрес для бизнеса
        </Link>
      </div>
    </Screen>
  );
}
