import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  {
    id: 'feature-1',
    title: 'Customizable Virtual & Physical Cards',
    image: PlaceHolderImages.find((img) => img.id === 'feature-1'),
  },
  {
    id: 'feature-2',
    title: 'Multi-Chain Stablecoin Support',
    image: PlaceHolderImages.find((img) => img.id === 'feature-2'),
  },
  {
    id: 'feature-3',
    title: 'Automated Expense Management',
    image: PlaceHolderImages.find((img) => img.id === 'feature-3'),
  },
  {
    id: 'feature-4',
    title: 'Programmable Payments & Policies',
    image: PlaceHolderImages.find((img) => img.id === 'feature-4'),
  }
];

export default function Features() {
  return (
    <section id="features" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Core Features
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            Empowering Web3 organizations with the financial tools they need to succeed.
          </p>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {features.map((item) => (
            item.image && (
              <div key={item.id} className="group relative">
                <Card className="overflow-hidden transition-all duration-300 group-hover:shadow-2xl group-hover:-translate-y-2">
                  <CardContent className="p-0">
                    <div className="aspect-w-3 aspect-h-4">
                       <Image
                        src={item.image.imageUrl}
                        alt={item.image.description}
                        width={600}
                        height={800}
                        className="object-cover"
                        data-ai-hint={item.image.imageHint}
                      />
                    </div>
                  </CardContent>
                  <CardFooter className="p-4">
                    <h3 className="text-md font-semibold text-foreground">
                      {item.title}
                    </h3>
                  </CardFooter>
                </Card>
              </div>
            )
          ))}
        </div>
      </div>
    </section>
  );
}
