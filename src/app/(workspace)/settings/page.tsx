import type { Metadata } from "next";

import { PageHeading } from "@/components/page-heading";
import { ThemeMenu } from "@/components/theme-menu";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: "Настройки" };

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <PageHeading title="Настройки" description="Персональные настройки рабочего пространства." />
      <Card className="max-w-3xl">
        <CardContent className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h2 className="font-semibold">Внешний вид</h2>
            <p className="text-sm leading-6 text-muted-foreground">
              Выберите светлую, тёмную или системную тему.
            </p>
          </div>
          <ThemeMenu />
        </CardContent>
      </Card>
    </div>
  );
}
