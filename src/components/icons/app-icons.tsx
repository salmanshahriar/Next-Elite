'use client';

import {
  GearIcon,
  UserIcon,
  SquaresFourIcon,
  SignOutIcon,
  ListIcon,
  CaretDownIcon,
  SidebarSimpleIcon,
  FolderSimpleIcon,
  ChartBarIcon,
} from '@phosphor-icons/react';
import type { ComponentProps } from 'react';

export const Icons = {
  settings: GearIcon,
  user: UserIcon,
  dashboard: SquaresFourIcon,
  logout: SignOutIcon,
  menu: ListIcon,
  down: CaretDownIcon,
  sidebarSimple: SidebarSimpleIcon,
  folder: FolderSimpleIcon,
  chart: ChartBarIcon,
} as const;

export type IconName = keyof typeof Icons;

interface IconProps extends Omit<ComponentProps<typeof GearIcon>, 'name'> {
  name: IconName;
}

export function Icon({ name, ...props }: IconProps) {
  const Cmp = Icons[name];
  return <Cmp {...props} />;
}
