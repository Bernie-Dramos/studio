'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/language-context';
import { workers } from '@/lib/data';
import { Mail, MapPin, Phone, Star } from 'lucide-react';

export default function WorkersPage() {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-12">
       <div className="text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            {t('find_workers_title')}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            {t('find_workers_subtitle')}
        </p>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {workers.map((worker) => (
          <Card key={worker.id} className="flex flex-col text-center">
            <CardHeader className="items-center">
              <Avatar className="h-24 w-24 border">
                <AvatarImage src={`https://picsum.photos/seed/${worker.id + 100}/200`} alt={worker.name} />
                <AvatarFallback>{worker.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardTitle className="font-headline">{worker.name}</CardTitle>
              <p className="text-sm text-primary">{t(worker.trade)}</p>
              <div className="mt-2 flex items-center justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${i < worker.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                  />
                ))}
                <span className="ml-1 text-sm text-muted-foreground">({worker.reviews} reviews)</span>
              </div>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {worker.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">{t(skill)}</Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex-col gap-2 p-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{worker.location}</span>
              </div>
              <Button className="w-full">{t('contact_worker')}</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
