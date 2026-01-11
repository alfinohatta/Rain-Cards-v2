
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselDots,
  type CarouselApi,
} from '@/components/ui/carousel';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

const testimonials = [
  {
    id: 'testimonial-1',
    name: 'Sarah Johnson',
    title: 'Digital Artist',
    quote:
      "Rain Cards transformed my portfolio. The 3D characters are incredibly detailed and the animations are so smooth. It's a game-changer for digital artists.",
    avatar: PlaceHolderImages.find((img) => img.id === 'testimonial-1'),
  },
  {
    id: 'testimonial-2',
    name: 'Michael Chen',
    title: 'Founder, CollectiCo',
    quote:
      'The team at Rain Cards delivered beyond our expectations. Their creativity and technical skill helped us launch a successful collection that our users love.',
    avatar: PlaceHolderImages.find((img) => img.id === 'testimonial-2'),
  },
  {
    id: 'testimonial-3',
    name: 'Emily White',
    title: 'Product Manager',
    quote:
      'Working with Rain Cards was a seamless experience. They are professional, responsive, and their work is of the highest quality. I highly recommend them.',
    avatar: PlaceHolderImages.find((img) => img.id === 'testimonial-3'),
  },
];

export default function Testimonials() {
  const [api, setApi] = useState<CarouselApi>();

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Loved by Creators and Collectors
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            Hear what our clients have to say about their experience with Rain Cards.
          </p>
        </div>
        <Carousel
          setApi={setApi}
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/2">
                <div className="p-4 h-full">
                  <Card className="h-full flex flex-col justify-between p-6 bg-background">
                    <CardContent className="p-0">
                      <p className="text-foreground/80">"{testimonial.quote}"</p>
                    </CardContent>
                    <div className="flex items-center mt-6">
                      {testimonial.avatar && (
                        <Avatar className="h-12 w-12 mr-4">
                          <AvatarImage
                            src={testimonial.avatar.imageUrl}
                            alt={testimonial.name}
                            data-ai-hint={testimonial.avatar.imageHint}
                          />
                          <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                      )}
                      <div>
                        <p className="font-semibold text-foreground">{testimonial.name}</p>
                        <p className="text-sm text-foreground/60">{testimonial.title}</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex items-center justify-center gap-4 mt-8">
            <CarouselPrevious variant="outline" size="icon" className="static" />
            <CarouselDots api={api} />
            <CarouselNext variant="outline" size="icon" className="static" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
