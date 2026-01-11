import { Wind, Twitter, Github, Linkedin } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const footerLinks = {
  company: [
    { name: 'About', href: '#about' },
    { name: 'Careers', href: '#careers' },
    { name: 'Partners', href: '#partners' },
    { name: 'Contact', href: '#contact' },
  ],
  services: [
    { name: '3D Characters', href: '#services' },
    { name: 'Animations', href: '#services' },
    { name: 'Collections', href: '#collections' },
    { name: 'Pricing', href: '#pricing' },
  ],
  legal: [
    { name: 'Terms of Service', href: '#' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Cookie Policy', href: '#' },
  ],
};

const socialLinks = [
  { name: 'Twitter', href: '#', icon: <Twitter /> },
  { name: 'Github', href: '#', icon: <Github /> },
  { name: 'LinkedIn', href: '#', icon: <Linkedin /> },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-background via-secondary/70 to-secondary/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About & Newsletter */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <Wind className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold">Rain Cards</span>
            </Link>
            <p className="mt-4 text-foreground/60 max-w-xs">
              Innovative 3D character cards and dynamic animations to bring your ideas to life.
            </p>
            <div className="mt-6">
              <h3 className="font-semibold">Subscribe to our newsletter</h3>
              <p className="text-sm text-foreground/60 mt-1">
                The latest news, articles, and resources, sent to your inbox weekly.
              </p>
              <form className="mt-4 flex gap-2">
                <Input type="email" placeholder="Enter your email" className="flex-1" />
                <Button type="submit">Subscribe</Button>
              </form>
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:col-span-3 gap-8">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Company</h3>
              <ul className="mt-4 space-y-2">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-foreground/80 hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Services</h3>
              <ul className="mt-4 space-y-2">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-foreground/80 hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Legal</h3>
              <ul className="mt-4 space-y-2">
                {footerLinks.legal.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-foreground/80 hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <hr className="my-8 border-border" />

        <div className="flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
          <p className="text-sm text-foreground/60">
            © {new Date().getFullYear()} Rain Cards Inc. All rights reserved.
          </p>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                className="text-foreground/80 hover:text-primary transition-colors"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
