'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/language-context';
import { jobCategories } from '@/lib/data';
import Link from 'next/link';

export default function CategoriesPage() {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-center font-headline text-4xl font-bold">{t('browse_categories')}</h1>
      <p className="mt-2 text-center text-muted-foreground">{t('browse_categories_subtitle')}</p>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {jobCategories.map((category) => (
          <Link href={`/jobs?category=${category.name}`} key={category.id}>
            <Card className="group flex h-full flex-col items-center justify-center text-center transition-all hover:bg-primary/5 hover:shadow-lg">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 transition-all group-hover:scale-110">
                  <category.icon className="h-8 w-8 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="font-headline text-xl capitalize">{t(category.name)}</CardTitle>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
