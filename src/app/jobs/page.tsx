'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/contexts/language-context';
import { jobs as allJobs, jobCategories } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Building, HardHat, MapPin, Search, Wallet, SlidersHorizontal } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';

export default function JobsPage() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredJobs = allJobs.filter((job) => {
    const term = searchTerm.toLowerCase();
    const jobTitle = t(job.title).toLowerCase();
    const jobCompany = job.company.toLowerCase();
    const categoryMatch = !selectedCategory || job.category.name === selectedCategory;
    
    return categoryMatch && (jobTitle.includes(term) || jobCompany.includes(term));
  });

  const handleCategoryChange = (categoryName: string) => {
    setSelectedCategory(prev => prev === categoryName ? null : categoryName);
  }

  const Filters = () => (
    <div className="space-y-6">
        <div>
            <h3 className="mb-4 font-headline text-lg font-semibold">{t('category')}</h3>
            <div className="space-y-3">
                {jobCategories.map((category) => (
                    <div key={category.id} className="flex items-center space-x-2">
                        <Checkbox 
                            id={category.name} 
                            checked={selectedCategory === category.name}
                            onCheckedChange={() => handleCategoryChange(category.name)}
                        />
                        <label htmlFor={category.name} className="flex items-center gap-2 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            <category.icon className="h-4 w-4 text-muted-foreground" />
                            {t(category.name)}
                        </label>
                    </div>
                ))}
            </div>
        </div>
        <div>
            <h3 className="mb-4 font-headline text-lg font-semibold">{t('location')}</h3>
            <Select>
                <SelectTrigger>
                    <SelectValue placeholder={t('select_location')} />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="maputo">Maputo</SelectItem>
                    <SelectItem value="matola">Matola</SelectItem>
                    <SelectItem value="beira">Beira</SelectItem>
                    <SelectItem value="nampula">Nampula</SelectItem>
                </SelectContent>
            </Select>
        </div>
        <div>
            <h3 className="mb-4 font-headline text-lg font-semibold">{t('job_type')}</h3>
            <Select>
                <SelectTrigger>
                    <SelectValue placeholder={t('select_job_type')} />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="full-time">{t('full_time')}</SelectItem>
                    <SelectItem value="part-time">{t('part_time')}</SelectItem>
                    <SelectItem value="contract">{t('contract')}</SelectItem>
                </SelectContent>
            </Select>
        </div>
    </div>
  )

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            {t('find_your_next_job')}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            {t('find_jobs_subtitle')}
        </p>
      </div>

       <div className="mx-auto mt-8 max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder={t('search_placeholder')}
                className="w-full rounded-full bg-background py-6 pl-12 pr-32 text-lg"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Button size="lg" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full">
                {t('search_button')}
              </Button>
            </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-4">
        <aside className="hidden md:block">
            <h2 className="font-headline text-xl font-bold mb-6">{t('filters')}</h2>
            <Filters />
        </aside>

        <main className="md:col-span-3">
            <div className="flex items-center justify-between mb-6">
                <p className="text-muted-foreground">{t('showing_results', {count: filteredJobs.length})}</p>
                 <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="outline" className="md:hidden">
                            <SlidersHorizontal className="mr-2" />
                            {t('filters')}
                        </Button>
                    </SheetTrigger>
                    <SheetContent>
                        <div className="py-6">
                           <h2 className="font-headline text-xl font-bold mb-6">{t('filters')}</h2>
                           <Filters />
                        </div>
                    </SheetContent>
                </Sheet>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {filteredJobs.length > 0 ? (
                    filteredJobs.map((job) => (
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
                    ))
                ) : (
                    <div className="col-span-full text-center py-16">
                        <p className="text-muted-foreground">{t('no_jobs_found')}</p>
                    </div>
                )}
            </div>
        </main>
      </div>
    </div>
  );
}
