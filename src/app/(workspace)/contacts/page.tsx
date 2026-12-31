import { UsersRound } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/empty-state";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Контакты" };

export default function ContactsPage() {
  return (
    <div className="space-y-8">
      <PageHeading title="Контакты" description="Клиенты и деловые контакты." />
      <EmptyState
        icon={UsersRound}
        title="Пока нет контактов"
        description="Здесь будут видны контакты и сведения для связи с ними."
      />
    </div>
  );
}
