"use client";

import { ChevronRight, Layers3, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { isSectionActive, navigation } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function Brand() {
  return (
    <Link
      href="/dashboard"
      className="inline-flex items-center gap-2.5 rounded-md text-lg font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
        <Layers3 aria-hidden="true" className="size-4" />
      </span>
      FlowCRM
    </Link>
  );
}

export function WorkspaceNavigation({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Разделы CRM">
      <ul className="space-y-1">
        {navigation.map(({ href, label, icon: Icon }) => {
          const active = isSectionActive(pathname, href);
          const link = (
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                active
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Icon aria-hidden="true" className="size-[18px] shrink-0" />
              {label}
            </Link>
          );

          return <li key={href}>{mobile ? <SheetClose asChild>{link}</SheetClose> : link}</li>;
        })}
      </ul>
    </nav>
  );
}

export function MobileNavigation() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Открыть меню">
          <Menu aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="max-w-72 overflow-y-auto bg-card">
        <SheetHeader className="border-b px-5 py-5">
          <SheetTitle>FlowCRM</SheetTitle>
          <SheetDescription className="sr-only">Навигация по разделам CRM</SheetDescription>
        </SheetHeader>
        <div className="px-3">
          <WorkspaceNavigation mobile />
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function CurrentSection() {
  const pathname = usePathname();
  const current = navigation.find(({ href }) => isSectionActive(pathname, href));

  return (
    <div className="flex items-center gap-2.5 text-sm">
      <span className="text-muted-foreground">Рабочее пространство</span>
      {current && (
        <>
          <ChevronRight aria-hidden="true" className="size-3.5 text-muted-foreground" />
          <span className="font-medium">{current.label}</span>
        </>
      )}
    </div>
  );
}
