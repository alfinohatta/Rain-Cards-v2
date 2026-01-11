import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import RainEffect from '../effects/rain-effect';

export default function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-character');

  return (
    <section id="home" className="relative w-full h-[90vh] min-h-[700px] flex items-center justify-center text-center overflow-hidden">
      <RainEffect />
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background to-background z-10" />

      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover object-top scale-110"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      
      <div className="relative z-20 container px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl font-headline">
          The Future of Collection
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-foreground/80 sm:text-xl">
          Experience the next generation of digital collectibles with stunning 3D characters and dynamic animations.
        </p>
        <div className="mt-10">
          <Button size="lg">Explore Collections</Button>
        </div>
      </div>
    </section>
  );
}
