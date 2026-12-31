import { BriefcaseBusiness } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/empty-state";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Сделки" };

export default function DealsPage() {
  return (
    <div className="space-y-8">
      <PageHeading title="Сделки" description="Сделки с клиентами и этапы продаж." />
      <EmptyState
        icon={BriefcaseBusiness}
        title="Пока нет сделок"
        description="Здесь будут видны сделки и их текущие этапы."
      />
    </div>
  );
}
