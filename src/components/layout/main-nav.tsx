'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/contexts/language-context';
import { cn } from '@/lib/utils';

interface MainNavProps {
  isMobile?: boolean;
}

export function MainNav({ isMobile = false }: MainNavProps) {
  const pathname = usePathname();
  const { t } = useLanguage();

  const routes = [
    { href: '/jobs', label: t('find_jobs_nav') },
    { href: '/workers', label: t('find_workers_nav') },
    { href: '/manufacturers', label: t('find_manufacturers_nav') },
    { href: '/manufacturers/invoice-estimator', label: t('invoice_estimator_nav') },
  ];

  return (
    <nav
      className={cn(
        'flex items-center space-x-4 lg:space-x-6',
        isMobile && 'flex-col space-x-0 space-y-4 items-start pt-6'
      )}
    >
      {routes.map((route) => (
        <Link
          key={route.href}
          href={route.href}
          className={cn(
            'text-sm font-medium transition-colors hover:text-primary',
            pathname === route.href ? 'text-foreground' : 'text-muted-foreground',
            isMobile && 'text-lg'
          )}
        >
          {route.label}
        </Link>
      ))}
    </nav>
  );
}
