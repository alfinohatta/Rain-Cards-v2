import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const partnerIds = ['partner-1', 'partner-2', 'partner-3', 'partner-4', 'partner-5', 'partner-6'];
const partners = partnerIds.map(id => PlaceHolderImages.find(img => img.id === id)).filter(Boolean);

// Duplicate the logos for a seamless loop
const allPartners = [...partners, ...partners];

const lane1 = allPartners.slice(0, allPartners.length / 2);
const lane2 = allPartners.slice(allPartners.length / 2);

export default function Partners() {
  return (
    <section id="partners" className="py-16 sm:py-24 bg-card overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Our Valued Partners
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            We are proud to collaborate with industry leaders to push the boundaries of digital collectibles.
          </p>
        </div>
      </div>
      <div className="relative flex flex-col gap-8 py-8">
        {/* Gradient overlays for fading effect */}
        <div className="absolute top-0 left-0 bottom-0 w-16 bg-gradient-to-r from-card to-transparent z-10" />
        <div className="absolute top-0 right-0 bottom-0 w-16 bg-gradient-to-l from-card to-transparent z-10" />
        
        {/* Lane 1: Scrolling left */}
        <div className="flex animate-scroll-left">
          {lane1.map((partner, index) => (
             partner && (
              <div key={`lane1-${index}-${partner.id}`} className="flex-shrink-0 mx-4 sm:mx-8 w-28 sm:w-40 flex justify-center items-center">
                <Image
                  src={partner.imageUrl}
                  alt={partner.description}
                  width={200}
                  height={100}
                  className="object-contain h-12 sm:h-16 w-auto filter grayscale hover:grayscale-0 transition-all duration-300"
                  data-ai-hint={partner.imageHint}
                />
              </div>
            )
          ))}
        </div>

        {/* Lane 2: Scrolling right */}
        <div className="flex animate-scroll-right">
          {lane2.map((partner, index) => (
             partner && (
                <div key={`lane2-${index}-${partner.id}`} className="flex-shrink-0 mx-4 sm:mx-8 w-28 sm:w-40 flex justify-center items-center">
                <Image
                  src={partner.imageUrl}
                  alt={partner.description}
                  width={200}
                  height={100}
                  className="object-contain h-12 sm:h-16 w-auto filter grayscale hover:grayscale-0 transition-all duration-300"
                  data-ai-hint={partner.imageHint}
                />
              </div>
            )
          ))}
        </div>
      </div>
    </section>
  );
}
