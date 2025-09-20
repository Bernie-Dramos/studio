'use client';
import Link from 'next/link';
import { useLanguage } from '@/contexts/language-context';
import { MainNav } from './main-nav';
import { LanguageToggle } from '../language-toggle';
import { Button } from '../ui/button';
import { HardHat } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';

export function Header() {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-8 flex items-center space-x-2">
          <HardHat className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block font-headline">{t('appName')}</span>
        </Link>
        <div className="hidden md:flex flex-1">
            <MainNav />
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2 md:space-x-4">
          <LanguageToggle />
          <Button className="hidden sm:inline-flex">{t('post_a_job')}</Button>
          <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" className="md:hidden">Menu</Button>
            </SheetTrigger>
            <SheetContent>
                <MainNav isMobile={true} />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
