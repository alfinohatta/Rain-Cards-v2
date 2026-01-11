import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function Aside() {
  const asideImage = PlaceHolderImages.find((img) => img.id === 'dicoding-profile');

  return (
    <aside className="lg:w-1/4 lg:sticky lg:top-20 h-fit">
      <Card>
        <CardHeader>
          <CardTitle>About The Author</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center text-center">
          {asideImage && (
             <div className="w-48 h-48 rounded-full overflow-hidden mb-4 shadow-lg">
                <Image
                  src={asideImage.imageUrl}
                  alt={asideImage.description}
                  width={192}
                  height={192}
                  className="object-cover w-full h-full"
                  data-ai-hint={asideImage.imageHint}
                />
              </div>
          )}
          <h3 className="font-semibold">Alfino Hatta</h3>
          <p className="text-sm text-foreground/80 mt-2">
            This project was created to fulfill the submission for the "Belajar Membuat Website" class at Dicoding.
          </p>
        </CardContent>
      </Card>
    </aside>
  );
}