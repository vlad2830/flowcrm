import { Activity, ArrowUpRight, BriefcaseBusiness, ListChecks, UsersRound } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { EmptyState } from "@/components/empty-state";
import { PageHeading } from "@/components/page-heading";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: "Обзор" };

const metrics = [
  { href: "/contacts", label: "Контакты", detail: "Всего в CRM", icon: UsersRound },
  { href: "/deals", label: "Сделки", detail: "В работе", icon: BriefcaseBusiness },
  { href: "/tasks", label: "Задачи", detail: "Открытые", icon: ListChecks },
] as const;

export default function DashboardPage() {
  return (
    <div className="space-y-9">
      <PageHeading
        title="Обзор"
        description="Состояние ваших контактов, сделок и задач в одном месте."
      />

      <section aria-labelledby="metrics-heading" className="space-y-3">
        <h2 id="metrics-heading" className="text-sm font-semibold">
          Показатели
        </h2>
        <ul className="grid gap-4 sm:grid-cols-3">
          {metrics.map(({ href, label, detail, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className="group block h-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Card className="h-full gap-0 py-0 transition-colors group-hover:border-ring/50">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="grid size-9 place-items-center rounded-lg bg-accent text-accent-foreground">
                        <Icon aria-hidden="true" className="size-4" />
                      </span>
                      <ArrowUpRight aria-hidden="true" className="size-4 text-muted-foreground" />
                    </div>
                    <p className="mt-4 text-sm font-medium">{label}</p>
                    <p className="mt-1 text-3xl leading-none font-semibold tabular-nums">0</p>
                    <p className="mt-2 text-sm text-muted-foreground">{detail}</p>
                  </CardContent>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="activity-heading" className="space-y-3">
        <h2 id="activity-heading" className="text-sm font-semibold">
          Активность
        </h2>
        <EmptyState
          icon={Activity}
          title="Пока нет событий"
          description="Здесь будут видны изменения в контактах, сделках и задачах."
        />
      </section>
    </div>
  );
}
