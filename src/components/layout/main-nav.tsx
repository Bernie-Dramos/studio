'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/contexts/language-context';
import { cn } from '@/lib/utils';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { jobCategories } from '@/lib/data';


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
  ];

  if (isMobile) {
    return (
        <nav className="flex flex-col space-y-4 pt-6 items-start">
            {routes.map((route) => (
            <Link
                key={route.href}
                href={route.href}
                className={cn(
                'text-lg font-medium transition-colors hover:text-primary',
                pathname === route.href ? 'text-foreground' : 'text-muted-foreground',
                )}
            >
                {route.label}
            </Link>
            ))}
             <Link
                href="/categories"
                className={cn(
                'text-lg font-medium transition-colors hover:text-primary',
                pathname === "/categories" ? 'text-foreground' : 'text-muted-foreground',
                )}
            >
                {t('categories')}
            </Link>
             <Link
                href="/manufacturers/invoice-estimator"
                className={cn(
                'text-lg font-medium transition-colors hover:text-primary',
                pathname === "/manufacturers/invoice-estimator" ? 'text-foreground' : 'text-muted-foreground',
                )}
            >
                {t('invoice_estimator_nav')}
            </Link>
        </nav>
    );
  }

  return (
    <NavigationMenu>
      <NavigationMenuList>
         {routes.map((route) => (
            <NavigationMenuItem key={route.href}>
                <Link href={route.href} legacyBehavior passHref>
                    <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), pathname === route.href ? "text-primary" : "")}>
                        {route.label}
                    </NavigationMenuLink>
                </Link>
            </NavigationMenuItem>
        ))}
        <NavigationMenuItem>
          <NavigationMenuTrigger>{t('categories')}</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
              {jobCategories.map((component) => (
                <ListItem
                  key={component.name}
                  title={t(component.name)}
                  href={`/jobs?category=${component.name}`}
                >
                  {t(`${component.name}_desc` as any)}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
         <NavigationMenuItem>
            <Link href="/manufacturers/invoice-estimator" legacyBehavior passHref>
                <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), pathname === "/manufacturers/invoice-estimator" ? "text-primary" : "")}>
                    {t('invoice_estimator_nav')}
                </NavigationMenuLink>
            </Link>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"
