import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function About() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-us');

  return (
    <section id="about" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
              About Rain Cards
            </h2>
            <p className="mt-6 text-lg text-foreground/80">
              At Rain Cards, we are revolutionizing the world of digital collectibles. We believe that every card should tell a story, and we bring those stories to life with breathtaking 3D characters and fluid, dynamic animations.
            </p>
            <p className="mt-4 text-lg text-foreground/80">
              Our team of artists, designers, and developers are passionate about creating high-quality, interactive experiences. We push the boundaries of technology to deliver collectibles that are not just owned, but experienced. Join us on this journey to redefine digital ownership.
            </p>
          </div>
          <div className="order-1 md:order-2">
            {aboutImage && (
              <div className="aspect-w-3 aspect-h-2 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  width={1200}
                  height={800}
                  className="object-cover"
                  data-ai-hint={aboutImage.imageHint}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
