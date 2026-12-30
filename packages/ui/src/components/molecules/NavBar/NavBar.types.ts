import type { ReactNode } from 'react';

export interface NavBarLink {
  label: string;
  href: string;
  active?: boolean;
}

export interface NavBarProps {
  brandHref?: string;
  brandSlot?: ReactNode;
  links?: NavBarLink[];
  rightSlot?: ReactNode;
  sticky?: boolean;
  className?: string;
}
