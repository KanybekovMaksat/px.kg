import { RefreshCw } from "lucide-react";
import { Screen } from "@/shared/ui/screen";

export const metadata = { title: "Нет соединения" };

export default function OfflinePage() {
  return (
    <Screen>
      <div className="px-6 py-24 text-center">
        <div className="mx-auto mb-5 grid h-[72px] w-[72px] place-items-center rounded-[22px] bg-line-soft text-3xl text-ink-400">
          <RefreshCw className="h-8 w-8" />
        </div>
        <div className="text-[22px] font-extrabold tracking-[-0.02em]">
          Нет соединения
        </div>
        <div className="mt-2.5 text-[15px] leading-relaxed text-ink-500">
          Витрина не загрузилась полностью. Проверьте интернет и попробуйте снова.
        </div>
        <div className="mt-7 rounded-2xl bg-line-soft p-4 text-left text-sm leading-relaxed text-ink-500">
          Загруженные ранее фото и цены остаются доступны — витрина показывает их из
          кэша.
        </div>
      </div>
    </Screen>
  );
}
