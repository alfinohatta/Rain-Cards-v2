import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Box, Sparkles, ToyBrick } from 'lucide-react';

const services = [
  {
    icon: <Box className="h-8 w-8 text-primary-foreground" />,
    title: 'Interactive 3D Characters',
    description: 'We craft realistic, high-fidelity 3D characters that serve as the face of your brand and respond to user interaction.',
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary-foreground" />,
    title: 'Dynamic 3D Animations',
    description: 'Engage your audience with unique 3D motion animations for each category, plus captivating rain-themed interactive effects.',
  },
  {
    icon: <ToyBrick className="h-8 w-8 text-primary-foreground" />,
    title: 'Full Collection Design',
    description: 'From concept to completion, we design entire collections of cards, ensuring a cohesive and compelling user experience.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            What We Offer
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            Our services are designed to create immersive and unforgettable digital experiences.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="bg-primary/60 border-primary shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="mb-4">
                  {service.icon}
                </div>
                <CardTitle className="text-primary-foreground">{service.title}</CardTitle>
                <CardDescription className="text-primary-foreground/80 pt-2">
                  {service.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
