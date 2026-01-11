import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Calendar, ArrowRight } from 'lucide-react';

const events = [
  {
    date: 'Oct 26, 2024',
    title: 'Rain Cards World Premiere',
    description: 'Join us for the official launch of our new Cybernetic Series. Get exclusive access and meet the artists.',
  },
  {
    date: 'Nov 15, 2024',
    title: 'Digital Art & Animation Summit',
    description: 'We will be speaking at the largest summit for digital creators. Visit our booth for live demos.',
  },
  {
    date: 'Dec 05, 2024',
    title: 'Community AMA & Drop Party',
    description: 'An online event for our community. Ask us anything and be the first to get your hands on our holiday special drop.',
  },
];

export default function Events() {
  return (
    <section id="events" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Upcoming Events
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            Connect with us at these upcoming events, both online and in person.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <Card key={event.title} className="flex flex-col bg-background">
              <CardHeader>
                <div className="flex items-center text-sm text-foreground/80 mb-2">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>{event.date}</span>
                </div>
                <CardTitle>{event.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{event.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button variant="link" className="p-0 h-auto">
                  Learn More <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
