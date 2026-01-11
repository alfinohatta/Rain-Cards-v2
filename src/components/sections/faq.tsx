import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What is a digital collectible card?',
    answer: 'A digital collectible card is a unique, digitally scarce item that you can own, trade, and use in various applications. Our cards are enhanced with 3D models and animations to make them truly special.',
  },
  {
    question: 'How do I purchase a Rain Card?',
    answer: 'You can purchase Rain Cards directly from our Collections section. We accept various payment methods, including credit cards and cryptocurrencies.',
  },
  {
    question: 'Can I trade my cards with other users?',
    answer: 'Yes, our platform includes a marketplace where you can securely trade your Rain Cards with other collectors from around the world.',
  },
  {
    question: 'What software is needed to view the 3D animations?',
    answer: 'No special software is needed! All of our 3D characters and animations are built with web technologies, so you can view them directly in your browser on desktop or mobile.',
  },
  {
    question: 'Do you offer custom card designs for businesses?',
    answer: 'Absolutely. Our Enterprise plan is designed for businesses looking for custom card designs, characters, and animations. Please contact our sales team for more information.',
  },
];

export default function Faq() {
  return (
    <section id="faq" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            Have questions? We have answers. If you can't find what you're looking for, feel free to contact us.
          </p>
        </div>
        <div className="mt-12 max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-foreground/80">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
