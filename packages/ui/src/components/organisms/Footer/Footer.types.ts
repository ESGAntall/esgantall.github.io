import type { ReactNode } from 'react';

export interface FooterColumn {
  title: string;
  links: Array<{ label: string; href: string; external?: boolean }>;
}

export interface FooterProps {
  id?: string;
  description: string;
  columns: FooterColumn[];
  copyright: string;
  metaRight?: string;
  brandSlot?: ReactNode;
}
