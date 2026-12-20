'use client';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/features/auth/hooks/auth-provider';
import { cn } from '@/libs/utils';
import { SignOutIcon } from '@phosphor-icons/react';
import { useTranslations } from 'next-intl';
import type { ReactElement } from 'react';

interface UserMenuProps {
  trigger: ReactElement;
  initials: string;
  align: 'start' | 'center' | 'end';
  contentClassName?: string;
  onLogout?: () => void;
}

const UserMenu = ({
  trigger,
  initials,
  align,
  contentClassName,
  onLogout,
}: UserMenuProps) => {
  const { user, signOut } = useAuth();
  const t = useTranslations('navigation');
  const tSidebar = useTranslations('sidebar');

  if (!user) return null;

  const handleSignOut = async () => {
    await signOut();
    onLogout?.();
  };

  return (
    <DropdownMenu defaultOpen>
      <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
      <DropdownMenuContent
        className={cn('w-64', contentClassName)}
        align={align}
      >
        <DropdownMenuLabel className="py-3 font-normal">
          <div className="flex flex-col items-center justify-center gap-3 text-center">
            <Avatar className="h-14 w-14 border-2 border-primary/20 shadow-xs">
              <AvatarFallback className="bg-primary/10 text-base font-bold text-primary">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex w-full min-w-0 flex-col items-center justify-center gap-1.5 px-1">
              <span className="max-w-full truncate text-sm font-semibold text-foreground">
                {user.email}
              </span>
              <span
                className={cn(
                  'inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold',
                  user.role === 'admin'
                    ? 'border-primary/30 bg-primary/15 text-primary'
                    : 'border-border bg-muted text-muted-foreground',
                )}
              >
                {tSidebar(user.role)}
              </span>
            </div>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="cursor-pointer text-destructive focus:bg-destructive/10 focus:text-destructive"
          onClick={() => void handleSignOut()}
        >
          <SignOutIcon weight="fill" className="h-4 w-4" />
          <span>{t('logout')}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserMenu;
