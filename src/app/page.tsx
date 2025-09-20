'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/contexts/language-context';
import { jobs as allJobs, jobCategories } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Building, HardHat, MapPin, Search, Wallet } from 'lucide-react';

export default function Home() {
  const { t } = useLanguage();
  const featuredJobs = allJobs.slice(0, 6);

  return (
    <div className="flex flex-col gap-8 md:gap-12">
      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            {t('home_hero_title')}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            {t('home_hero_subtitle')}
          </p>
          <div className="mx-auto mt-8 max-w-xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder={t('search_placeholder')}
                className="w-full rounded-full bg-background py-6 pl-12 pr-32 text-lg"
              />
              <Button size="lg" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full">
                {t('search_button')}
              </Button>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {jobCategories.slice(0, 5).map((category) => (
              <Button variant="outline" key={category.id} className="rounded-full">
                <category.icon className="mr-2 h-4 w-4" />
                {t(category.name)}
              </Button>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between">
            <h2 className="font-headline text-3xl font-bold">{t('featured_jobs')}</h2>
            <Button variant="link">{t('view_all_jobs')}</Button>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredJobs.map((job) => (
            <Card key={job.id} className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
              <CardHeader>
                <div className="flex items-start justify-between">
                    <div>
                        <CardTitle className="font-headline text-xl">{t(job.title)}</CardTitle>
                        <CardDescription className="flex items-center gap-2 pt-2">
                            <Building className="h-4 w-4 text-muted-foreground" />
                            <span>{job.company}</span>
                        </CardDescription>
                    </div>
                     <HardHat className={cn('h-10 w-10 text-muted-foreground', job.category.color)} />
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{t(job.description)}</p>
              </CardContent>
              <CardFooter className="flex-col items-start gap-4 bg-secondary/50 p-6">
                <div className="flex w-full justify-between text-sm">
                  <div className="flex items-center gap-2 font-semibold text-accent-foreground">
                    <Wallet className="h-5 w-5 text-accent" />
                    <span>{job.payment}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{job.location}</span>
                  </div>
                </div>
                <Button className="w-full">{t('apply_now')}</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
