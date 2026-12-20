'use client';

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import type { ComponentProps, ReactElement } from 'react';

interface SidebarTooltipProps {
  trigger: ReactElement;
  content: ComponentProps<typeof TooltipContent>;
}

export function SidebarTooltip({ trigger, content }: SidebarTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{trigger}</TooltipTrigger>
      <TooltipContent align="center" {...content} />
    </Tooltip>
  );
}
