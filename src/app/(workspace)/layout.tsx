import type { ReactNode } from "react";

import {
  Brand,
  CurrentSection,
  MobileNavigation,
  WorkspaceNavigation,
} from "@/components/layout/workspace-navigation";
import { ThemeMenu } from "@/components/theme-menu";

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <a
        href="#main-content"
        className="sr-only rounded-md bg-card px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
      >
        К содержимому
      </a>
      <aside className="sticky top-0 hidden h-dvh overflow-y-auto border-r bg-card lg:block">
        <div className="flex h-16 items-center border-b px-6">
          <Brand />
        </div>
        <div className="px-3 py-6">
          <WorkspaceNavigation />
        </div>
      </aside>
      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b bg-card px-4 sm:px-7 lg:px-9">
          <div className="flex items-center gap-3 lg:hidden">
            <MobileNavigation />
            <Brand />
          </div>
          <div className="hidden lg:block">
            <CurrentSection />
          </div>
          <ThemeMenu compact />
        </header>
        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto max-w-[85rem] scroll-mt-20 px-4 py-8 outline-none sm:px-7 sm:py-10 lg:px-9"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
