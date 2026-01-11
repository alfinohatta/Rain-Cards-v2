import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin } from 'lucide-react';

const jobOpenings = [
  {
    title: 'Senior 3D Artist',
    location: 'Remote',
  },
  {
    title: 'Lead Frontend Engineer (React)',
    location: 'New York, NY',
  },
  {
    title: 'Product Manager, Collectibles',
    location: 'Remote',
  },
];

export default function Careers() {
  return (
    <section id="careers" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Join Our Team
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            We are looking for passionate and talented individuals to help us shape the future of digital art and collectibles.
          </p>
        </div>
        <div className="mt-12 max-w-4xl mx-auto">
          <div className="space-y-6">
            {jobOpenings.map((job) => (
              <Card key={job.title} className="bg-background hover:bg-secondary/50 transition-colors">
                <div className="p-6 sm:flex sm:items-center sm:justify-between">
                  <div>
                    <CardTitle className="text-xl">{job.title}</CardTitle>
                    <CardDescription className="mt-2 flex items-center">
                      <MapPin className="h-4 w-4 mr-2" />
                      {job.location}
                    </CardDescription>
                  </div>
                  <div className="mt-4 sm:mt-0">
                    <Button>Apply Now</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
