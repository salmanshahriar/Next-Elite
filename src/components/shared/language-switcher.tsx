'use client';

import { supportedLocales, type Locale } from '@/features/site/config';
import { CaretDownIcon, GlobeIcon } from '@phosphor-icons/react';
import { useLocale, useTranslations } from 'next-intl';
import { useLazyMenu } from '@/hooks/use-lazy-component';
import type { ComponentProps } from 'react';

const loadLanguageMenu = async () => (await import('./language-menu')).default;

const localeShortCodes: Record<string, string> = supportedLocales.reduce(
  (acc, code) => {
    acc[code] = code.split('-')[0]?.toUpperCase() ?? code.toUpperCase();
    return acc;
  },
  {} as Record<string, string>,
);

const LanguageSwitcher = () => {
  const currentLocale = useLocale() as Locale;
  const t = useTranslations('common');

  const { Menu, triggerProps } = useLazyMenu(loadLanguageMenu);

  const renderTrigger = (props?: ComponentProps<'button'>) => (
    <button
      type="button"
      {...props}
      className="flex cursor-pointer items-center gap-1.5 rounded-md border-0 bg-transparent px-2 py-1.5 text-muted-foreground transition-all hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <GlobeIcon className="h-4 w-4" />
      <span className="text-sm font-medium">
        {localeShortCodes[currentLocale]}
      </span>
      <CaretDownIcon className="h-3 w-3 opacity-60" />
      <span className="sr-only">{t('selectLanguage')}</span>
    </button>
  );

  return Menu ? (
    <Menu trigger={renderTrigger()} />
  ) : (
    renderTrigger(triggerProps)
  );
};

export default LanguageSwitcher;
