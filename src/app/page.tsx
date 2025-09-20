'use client';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/contexts/language-context';
import { jobs as allJobs, jobCategories, testimonials } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Building, HardHat, MapPin, Search, Wallet } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const { t } = useLanguage();
  const featuredJobs = allJobs.slice(0, 6);

  return (
    <div className="flex flex-col gap-12 md:gap-16">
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
              <Button asChild variant="outline" key={category.id} className="rounded-full">
                <Link href="/categories">
                  <category.icon className="mr-2 h-4 w-4" />
                  {t(category.name)}
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between">
            <h2 className="font-headline text-3xl font-bold">{t('featured_jobs')}</h2>
            <Button asChild variant="link">
              <Link href="/jobs">{t('view_all_jobs')}</Link>
            </Button>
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

      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-center font-headline text-3xl font-bold">{t('testimonials_title')}</h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground">{t('testimonials_subtitle')}</p>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="flex flex-col">
                <CardContent className="pt-6">
                  <p className="italic text-foreground">"{t(testimonial.quote)}"</p>
                </CardContent>
                <CardFooter className="mt-auto flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={`https://picsum.photos/seed/${testimonial.id}/100`} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{t(testimonial.role)}</p>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
