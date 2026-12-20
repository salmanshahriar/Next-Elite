'use client';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';

interface SidebarSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side: 'left' | 'right';
  children: ReactNode;
}

export function SidebarSheet({
  open,
  onOpenChange,
  side,
  children,
}: SidebarSheetProps) {
  const t = useTranslations('sidebar');

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetHeader className="sr-only">
        <SheetTitle>{t('menu')}</SheetTitle>
      </SheetHeader>
      <SheetContent
        data-sidebar="sidebar"
        data-slot="sidebar"
        data-mobile="true"
        showCloseButton={false}
        className="h-dvh w-64 max-w-[85vw] gap-0 rounded-none border-s-0 border-e border-border/40 bg-background p-0 sm:max-w-[16rem] dark:border-border/60 dark:bg-card"
        side={side}
      >
        <div className="flex h-full w-full flex-col">{children}</div>
      </SheetContent>
    </Sheet>
  );
}
