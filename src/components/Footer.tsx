import { InfluRunnerLogo } from './Navbar';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const FOOTER_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'Services', id: 'services' },
  { label: 'Industries', id: 'industries' },
  { label: 'Our Work', id: 'work' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A1A] text-[#F6F3EE] border-t border-white/10">
      <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              aria-label="Back to top"
            >
              <InfluRunnerLogo inverted />
            </a>
            <p className="mt-5 max-w-[36ch] font-display text-xl font-bold leading-snug tracking-tight text-white">
              Make Your Brand Impossible To Scroll Past.
            </p>
            <p className="mt-4 max-w-[44ch] text-sm leading-[1.68] text-white/65">
              Creative strategy, performance marketing, and e-commerce growth
              exclusively for ambitious D2C and consumer brands across
              Ahmedabad, Gujarat, and India.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold text-[#E8500A]">Navigation</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-white/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold text-[#E8500A]">Contact</p>
            <div className="mt-4 space-y-3 text-sm text-white/75">
              <p>
                <a
                  href="mailto:pavan@influrunner.com"
                  className="transition-colors hover:text-white"
                >
                  pavan@influrunner.com
                </a>
              </p>
              <p>
                <a
                  href="tel:+918866947440"
                  className="tabular-nums transition-colors hover:text-white"
                >
                  +91 8866947440
                </a>
              </p>
              <address className="not-italic leading-relaxed text-white/65">
                C- 722 Siddhivinayak Towers, Besides Kataria Building OFF SG
                Highway, Makarba, Ahmedabad, 380051
              </address>
            </div>
          </div>
        </div>

        {/* Quiet Copyright & Domain Row */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>
            © {currentYear} InfluRunner. All rights reserved.
          </p>
          <p>
            d2c.influrunner.com · Makarba, Ahmedabad, Gujarat
          </p>
        </div>
      </div>
    </footer>
  );
}
