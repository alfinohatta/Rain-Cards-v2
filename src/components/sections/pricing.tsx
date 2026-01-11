import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Check } from 'lucide-react';

const pricingTiers = [
  {
    name: 'Starter',
    price: '$29',
    description: 'For individuals and small teams starting out.',
    features: ['5 custom cards', 'Basic 3D animations', 'Community support'],
    isFeatured: false,
  },
  {
    name: 'Pro',
    price: '$99',
    description: 'For growing businesses and professionals.',
    features: ['25 custom cards', 'Advanced 3D animations', 'Interactive effects', 'Priority support'],
    isFeatured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large organizations with custom needs.',
    features: ['Unlimited cards', 'Dedicated 3D artist', 'Full API access', '24/7 dedicated support'],
    isFeatured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Flexible Pricing for Everyone
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            Choose the perfect plan to bring your collection to life. No hidden fees.
          </p>
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col ${tier.isFeatured ? 'border-primary ring-2 ring-primary shadow-2xl' : 'border-border'}`}>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold">{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="text-center mb-6">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  {tier.name !== 'Enterprise' && <span className="text-foreground/60">/month</span>}
                </div>
                <ul className="space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="h-5 w-5 text-accent-foreground flex-shrink-0 mr-3 mt-1" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={tier.isFeatured ? 'default' : 'outline'}>
                  {tier.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
