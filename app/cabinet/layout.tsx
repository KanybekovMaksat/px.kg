import { CabinetShell } from "@/widgets/cabinet-nav";

export const metadata = { title: "Кабинет" };

export default function CabinetLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <CabinetShell>{children}</CabinetShell>;
}
