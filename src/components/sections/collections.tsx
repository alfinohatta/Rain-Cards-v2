import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const collections = [
  {
    id: 'collection-1',
    title: 'Cybernetic Series 1',
    image: PlaceHolderImages.find((img) => img.id === 'collection-1'),
  },
  {
    id: 'collection-2',
    title: 'Cybernetic Series 2',
    image: PlaceHolderImages.find((img) => img.id === 'collection-2'),
  },
  {
    id: 'collection-3',
    title: 'Cybernetic Series 3',
    image: PlaceHolderImages.find((img) => img.id === 'collection-3'),
  },
  {
    id: 'collection-4',
    title: 'Cybernetic Series 4',
    image: PlaceHolderImages.find((img) => img.id === 'collection-4'),
  }
];

export default function Collections() {
  return (
    <section id="collections" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Our Collections
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            Discover limited-edition series and unique cards, each with its own story.
          </p>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {collections.map((item) => (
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
