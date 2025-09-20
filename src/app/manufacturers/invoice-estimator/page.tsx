'use client';
import { useFormState, useFormStatus } from 'react-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useLanguage } from '@/contexts/language-context';
import { getInvoiceEstimation } from './actions';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Calendar as CalendarIcon, Clock, DollarSign, Lightbulb, Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

const formSchema = z.object({
  productDescription: z.string().min(10, { message: 'Must be at least 10 characters.' }),
  quantity: z.coerce.number().positive({ message: 'Must be a positive number.' }),
  currentManufacturingProcess: z.string().min(10, { message: 'Must be at least 10 characters.' }),
  newProcessDescription: z.string().optional(),
  deadline: z.date({ required_error: 'A deadline is required.' }),
});

function SubmitButton() {
  const { pending } = useFormStatus();
  const { t } = useLanguage();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          {t('estimating_button')}
        </>
      ) : (
        t('estimate_button')
      )}
    </Button>
  );
}

export default function InvoiceEstimatorPage() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction] = useFormState(getInvoiceEstimation, { data: null, error: null });
  const { pending } = useFormStatus();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productDescription: '',
      quantity: 100,
      currentManufacturingProcess: '',
      newProcessDescription: '',
    },
  });

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: t('error_estimation'),
        description: t('error_estimation_desc'),
      });
    }
  }, [state, toast, t]);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const formData = new FormData();
    formData.append('productDescription', values.productDescription);
    formData.append('quantity', String(values.quantity));
    formData.append('currentManufacturingProcess', values.currentManufacturingProcess);
    if(values.newProcessDescription) formData.append('newProcessDescription', values.newProcessDescription);
    formData.append('deadline', values.deadline.toISOString());
    
    formAction(formData);
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-center font-headline text-4xl font-bold">{t('estimator_title')}</h1>
      <p className="mt-2 text-center text-muted-foreground">{t('estimator_description')}</p>

      <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t('estimator_title')}</CardTitle>
          </CardHeader>
          <Form {...form}>
            <form ref={formRef} onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="productDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('product_description')}</FormLabel>
                      <FormControl>
                        <Textarea placeholder={t('product_description_placeholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="quantity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('quantity')}</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="currentManufacturingProcess"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('current_process')}</FormLabel>
                      <FormControl>
                        <Textarea placeholder={t('current_process_placeholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="newProcessDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('new_process')}</FormLabel>
                      <FormControl>
                        <Textarea placeholder={t('new_process_placeholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="deadline"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>{t('deadline')}</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={'outline'}
                              className={cn(
                                'w-full pl-3 text-left font-normal',
                                !field.value && 'text-muted-foreground'
                              )}
                            >
                              {field.value ? (
                                format(field.value, 'PPP')
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) => date < new Date()}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter>
                <SubmitButton />
              </CardFooter>
            </form>
          </Form>
        </Card>

        <Card className="bg-secondary/50">
          <CardHeader>
            <CardTitle>{t('estimation_result')}</CardTitle>
          </CardHeader>
          <CardContent>
            {pending ? (
              <div className="space-y-6">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-24 w-full" />
              </div>
            ) : state.data ? (
              <div className="space-y-4">
                <div className="flex items-start gap-4 rounded-lg border bg-background p-4">
                    <Clock className="h-6 w-6 text-primary" />
                    <div>
                        <p className="text-sm text-muted-foreground">{t('estimated_time')}</p>
                        <p className="text-lg font-bold">{state.data.estimatedManufacturingTime}</p>
                    </div>
                </div>
                 <div className="flex items-start gap-4 rounded-lg border bg-background p-4">
                    <DollarSign className="h-6 w-6 text-primary" />
                    <div>
                        <p className="text-sm text-muted-foreground">{t('estimated_cost')}</p>
                        <p className="text-lg font-bold">{state.data.estimatedCost}</p>
                    </div>
                </div>
                 <div className="flex items-start gap-4 rounded-lg border bg-background p-4">
                    <CalendarIcon className="h-6 w-6 text-primary" />
                    <div>
                        <p className="text-sm text-muted-foreground">{t('estimated_date')}</p>
                        <p className="text-lg font-bold">{new Date(state.data.estimatedCompletionDate).toLocaleDateString()}</p>
                    </div>
                </div>
                <div className="flex items-start gap-4 rounded-lg border bg-background p-4">
                    <Lightbulb className="h-6 w-6 text-primary" />
                    <div>
                        <p className="text-sm text-muted-foreground">{t('reasoning')}</p>
                        <p className="text-sm">{state.data.reasoning}</p>
                    </div>
                </div>
              </div>
            ) : (
                <div className="flex h-full items-center justify-center">
                    <p className="text-muted-foreground">Your estimation results will appear here.</p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
