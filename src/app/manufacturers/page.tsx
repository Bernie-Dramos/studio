'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/language-context';
import { manufacturers } from '@/lib/data';
import { Star, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function ManufacturersPage() {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            {t('find_manufacturers_title')}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            {t('find_manufacturers_subtitle')}
        </p>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {manufacturers.map((manufacturer) => (
          <Card key={manufacturer.id} className="flex flex-col">
            <CardHeader className="items-center">
              <Avatar className="h-24 w-24 border">
                <AvatarImage src={`https://picsum.photos/seed/${manufacturer.id}/200`} alt={manufacturer.name} />
                <AvatarFallback>{manufacturer.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </CardHeader>
            <CardContent className="flex-grow text-center">
              <CardTitle className="font-headline">{manufacturer.name}</CardTitle>
              <CardDescription className="mt-1">{manufacturer.specialty}</CardDescription>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {manufacturer.materials.map((material) => (
                  <Badge key={material} variant="secondary">{material}</Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex-col items-center justify-center p-6">
                <div className='flex items-center justify-center gap-4 w-full mb-4'>
                    <div className="flex items-center gap-1">
                        <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                        <span className="font-bold">{manufacturer.rating.toFixed(1)}</span>
                        <span className="text-sm text-muted-foreground">({manufacturer.reviews} reviews)</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{manufacturer.location}</span>
                    </div>
                </div>
              <Link href="/manufacturers/invoice-estimator" className='w-full'>
                <Button className="w-full">{t('get_an_estimate')}</Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
