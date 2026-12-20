'use client';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { AuthProvider, useAuth } from '@/features/auth/hooks/auth-provider';
import type { AuthUser } from '@/features/auth/types';
import { cn } from '@/libs/utils';
import { useLazyMenu } from '@/hooks/use-lazy-component';
import { useTranslations } from 'next-intl';
import type { ComponentProps } from 'react';

const loadUserMenu = async () => (await import('./user-menu')).default;

interface UserDropdownProps {
  hideEmailOnMobile?: boolean;
  onlyAvatar?: boolean;
  align?: 'start' | 'center' | 'end';
  contentClassName?: string;
  onLogout?: () => void;
}

export const UserDropdown = ({
  hideEmailOnMobile = false,
  onlyAvatar = false,
  align = 'end',
  contentClassName,
  onLogout,
}: UserDropdownProps) => {
  const { user } = useAuth();
  const { Menu, triggerProps } = useLazyMenu(loadUserMenu);
  const t = useTranslations('navigation');

  if (!user) return null;

  const initials = user.email?.split('@')[0]?.slice(0, 2).toUpperCase() || 'U';

  const renderTrigger = (props?: ComponentProps<'button'>) => (
    <button
      type="button"
      {...props}
      className={cn(
        'flex shrink-0 cursor-pointer items-center justify-center rounded-md border border-border/40 bg-background/40 backdrop-blur-xl transition-all hover:border-primary/30 hover:bg-accent/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden',
        onlyAvatar ? 'size-8 p-0' : 'h-9 gap-2 ps-1',
      )}
    >
      <span className="sr-only">{t('accountMenu')}</span>
      <Avatar className={cn('shrink-0', onlyAvatar ? 'size-7' : 'size-6.5')}>
        <AvatarFallback
          className={cn(
            'bg-primary/8 font-semibold text-primary',
            'text-[10px]',
          )}
        >
          {initials}
        </AvatarFallback>
      </Avatar>
      {!onlyAvatar && (
        <span
          className={cn(
            'max-w-44 truncate pe-3 text-sm font-medium text-foreground',
            hideEmailOnMobile ? 'hidden lg:inline-block' : 'inline-block',
          )}
        >
          {user.email}
        </span>
      )}
    </button>
  );

  return Menu ? (
    <Menu
      trigger={renderTrigger()}
      initials={initials}
      align={align}
      contentClassName={contentClassName}
      onLogout={onLogout}
    />
  ) : (
    renderTrigger(triggerProps)
  );
};

export const StandaloneUserDropdown = ({
  user,
  ...props
}: UserDropdownProps & { user: AuthUser }) => (
  <AuthProvider initialUser={user}>
    <UserDropdown {...props} />
  </AuthProvider>
);
