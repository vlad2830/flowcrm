import { ListChecks } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/empty-state";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Задачи" };

export default function TasksPage() {
  return (
    <div className="space-y-8">
      <PageHeading title="Задачи" description="Дела, сроки и напоминания по работе с клиентами." />
      <EmptyState
        icon={ListChecks}
        title="Пока нет задач"
        description="Здесь будут видны запланированные задачи."
      />
    </div>
  );
}
