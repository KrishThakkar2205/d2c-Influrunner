import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, X } from 'lucide-react';

interface ContactSectionProps {
  inquiryTopic: string;
  onClearTopic: () => void;
}

const CONTACT_DETAILS = {
  email: 'pavan@influrunner.com',
  phoneDisplay: '+91 8866947440',
  phoneHref: 'tel:+918866947440',
  address:
    'C- 722 Siddhivinayak Towers, Besides Kataria Building OFF SG Highway, Makarba, Ahmedabad, 380051',
};

export function ContactSection({
  inquiryTopic,
  onClearTopic,
}: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'address' | null>(null);

  const handleCopy = async (
    field: 'email' | 'phone' | 'address',
    value: string,
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2200);
    } catch {
      // Fallback no-op if clipboard API is unavailable in sandbox
    }
  };

  const mailtoSubject = inquiryTopic
    ? `D2C Growth Inquiry – ${inquiryTopic}`
    : 'D2C Brand Growth Inquiry – InfluRunner';

  const mailtoHref = `mailto:${CONTACT_DETAILS.email}?subject=${encodeURIComponent(mailtoSubject)}`;

  return (
    <section
      id="contact"
      className="bg-[#FFFFFF] py-20 sm:py-24 lg:py-32 border-t border-[#1A1A1A]/10"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Contact Header */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#E8500A] sm:text-sm">
                Contact Information
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[#1A1A1A] text-balance sm:text-4xl lg:text-[3.1rem]">
                Let&apos;s Talk About Your Brand.
              </h2>
              <p className="mt-5 max-w-[44ch] text-sm leading-[1.7] text-[#1A1A1A]/75 sm:text-base">
                Reach out directly by email, phone, or visit our studio in
                Ahmedabad. Whether you&apos;re launching a new consumer product
                or scaling an established D2C storefront, we&apos;d love to hear
                what you&apos;re building.
              </p>

              {inquiryTopic && (
                <div className="mt-7 flex items-center justify-between gap-3 rounded-sm border border-[#1A1A1A]/15 bg-[#F6F3EE] px-4 py-3 text-xs text-[#1A1A1A]">
                  <span>
                    Topic selected:{' '}
                    <strong className="font-semibold text-[#E8500A]">
                      {inquiryTopic}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={onClearTopic}
                    aria-label="Clear selected topic"
                    className="inline-flex h-6 w-6 items-center justify-center rounded-sm text-[#1A1A1A]/60 transition-colors hover:bg-[#1A1A1A] hover:text-white cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3 pt-6 border-t border-[#1A1A1A]/12">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 rounded-sm bg-[#E8500A] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1A1A1A] whitespace-nowrap shrink-0"
              >
                <span>Email Our Team</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={CONTACT_DETAILS.phoneHref}
                className="inline-flex items-center gap-2 rounded-sm border border-[#1A1A1A]/20 bg-transparent px-6 py-3.5 text-sm font-semibold text-[#1A1A1A] transition-colors duration-150 hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white whitespace-nowrap shrink-0"
              >
                <span>Call Us Directly</span>
              </a>
            </div>
          </div>

          {/* Right Architectural Contact Info Panel */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#1A1A1A]/12 rounded-sm border border-[#1A1A1A]/12 bg-[#F6F3EE]">
              {/* Email Row */}
              <div className="flex flex-col justify-between gap-4 p-7 sm:flex-row sm:items-center sm:p-9">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#E8500A]">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Business Email</span>
                  </div>
                  <a
                    href={mailtoHref}
                    className="mt-2 block break-all font-display text-2xl font-bold tracking-[-0.02em] text-[#1A1A1A] transition-colors hover:text-[#E8500A] sm:text-3xl"
                  >
                    {CONTACT_DETAILS.email}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy('email', CONTACT_DETAILS.email)}
                  className="inline-flex items-center gap-1.5 self-start rounded-sm border border-[#1A1A1A]/15 bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white cursor-pointer whitespace-nowrap shrink-0 sm:self-center"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#E8500A]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone Row */}
              <div className="flex flex-col justify-between gap-4 p-7 sm:flex-row sm:items-center sm:p-9">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#E8500A]">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Phone &amp; Inquiries</span>
                  </div>
                  <a
                    href={CONTACT_DETAILS.phoneHref}
                    className="mt-2 block font-display text-2xl font-bold tracking-[-0.02em] text-[#1A1A1A] tabular-nums transition-colors hover:text-[#E8500A] sm:text-3xl"
                  >
                    {CONTACT_DETAILS.phoneDisplay}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy('phone', CONTACT_DETAILS.phoneDisplay)}
                  className="inline-flex items-center gap-1.5 self-start rounded-sm border border-[#1A1A1A]/15 bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white cursor-pointer whitespace-nowrap shrink-0 sm:self-center"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#E8500A]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Phone</span>
                    </>
                  )}
                </button>
              </div>

              {/* Studio Address Row */}
              <div className="flex flex-col justify-between gap-4 p-7 sm:flex-row sm:items-start sm:p-9">
                <div className="max-w-xl">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#E8500A]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Studio Address</span>
                  </div>
                  <address className="mt-2.5 not-italic font-display text-lg font-bold leading-snug tracking-[-0.015em] text-[#1A1A1A] sm:text-xl">
                    {CONTACT_DETAILS.address}
                  </address>
                  <p className="mt-2 text-xs text-[#1A1A1A]/60">
                    d2c.influrunner.com · Ahmedabad, Gujarat, India
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy('address', CONTACT_DETAILS.address)}
                  className="inline-flex items-center gap-1.5 self-start rounded-sm border border-[#1A1A1A]/15 bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedField === 'address' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#E8500A]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
