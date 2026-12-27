import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Phone } from 'lucide-react';
import type { CleaningService } from '../config/services';
import { servicesData } from '../config/services';
import { businessConfig } from '../config/business';
import { Container } from './ui/Container';

export const ServicePage = ({ service }: { service: CleaningService }) => {
  useEffect(() => {
    const title = `${service.title} Toronto | ID Cleaning Solutions`;
    const description = `${service.shortDescription} ID Cleaning Solutions provides ${service.title.toLowerCase()} in Toronto and the Greater Toronto Area, Ontario. Call ${businessConfig.contact.phoneDisplay}.`;
    const url = `https://idcleaningsolutions.ca/${service.slug}`;

    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        const [name, val] = selector.replace(/[\[\]"]/g, '').split('=');
        el.setAttribute(name, val);
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[name="robots"]', 'content', 'index, follow');
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', url);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
    window.scrollTo(0, 0);
  }, [service]);

  const others = servicesData.filter((s) => s.id !== service.id);

  return (
    <main id="main" className="bg-white pt-[68px] sm:pt-[76px]">
      <Container className="py-10 sm:py-14 lg:py-16">
        <a href="/#services" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-azure hover:text-navy">
          <ArrowLeft className="h-3.5 w-3.5" /> All cleaning services
        </a>

        <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-azure">
          {service.badge ?? 'Cleaning service'} · Toronto &amp; GTA, Ontario
        </p>
        <h1 className="mt-3 max-w-[22ch] text-[32px] font-extrabold leading-[1.08] tracking-[-0.03em] text-navy sm:text-[42px]">
          {service.title} in Toronto
        </h1>
        <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.75] text-muted sm:text-base">
          {service.fullDescription} ID Cleaning Solutions serves Toronto and the Greater Toronto Area
          and surrounding regions, Ontario, including {businessConfig.location.suburbsServed.slice(1, 7).join(', ')}.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href="/#contact" className="inline-flex items-center gap-1.5 rounded-md bg-azure px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-navy">
            Request this service <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a href={`tel:${businessConfig.contact.phoneNumber}`} className="inline-flex items-center gap-1.5 rounded-md border border-navy/20 px-4 py-2.5 text-[13px] font-semibold text-navy hover:border-azure hover:text-azure">
            <Phone className="h-3.5 w-3.5" /> {businessConfig.contact.phoneDisplay}
          </a>
        </div>

        <img
          src={service.image.src}
          alt={service.image.alt}
          width={service.image.width}
          height={service.image.height}
                              className="mt-10 h-[340px] w-full rounded-2xl object-cover object-[50%_25%] sm:h-[500px] lg:h-[600px]"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-[22px] font-extrabold tracking-[-0.02em] text-navy">What is included</h2>
            <ul className="mt-4 grid gap-2.5">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-[14px] leading-[1.6] text-navy/80">
                  <Check className="mt-[3px] h-4 w-4 shrink-0 text-azure" /> {feature}
                </li>
              ))}
            </ul>
                       <p className="mt-5 max-w-[58ch] text-[14px] leading-[1.75] text-muted">
              Every job is scoped before we start, so team size, timing, access and finish standard are
              agreed in advance.
            </p>
            <h3 className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-azure">Contact us</h3>
            <ul className="mt-3 grid gap-1.5 text-[14px] leading-[1.6] text-muted">
              <li>
                {businessConfig.managingDirector.split(' ')[0]}:{' '}
                <a href={`tel:${businessConfig.contact.phoneNumber}`} className="font-semibold text-navy hover:text-azure">
                  {businessConfig.contact.phoneDisplay}
                </a>
              </li>
              <li>
                {businessConfig.ceo.split(' ')[0]}:{' '}
                <a href={`tel:${businessConfig.contact.secondPhoneNumber}`} className="font-semibold text-navy hover:text-azure">
                  {businessConfig.contact.secondPhoneDisplay}
                </a>
              </li>
              <li>
                Email:{' '}
                <a href={`mailto:${businessConfig.contact.email}`} className="font-semibold text-navy hover:text-azure">
                  {businessConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[22px] font-extrabold tracking-[-0.02em] text-navy">Frequently asked questions</h2>
            <div className="mt-4 grid gap-5">
              <div>
                <h3 className="text-[15px] font-bold text-navy">Which areas do you cover?</h3>
                <p className="mt-1 text-[14px] leading-[1.7] text-muted">
                  Toronto and the Greater Toronto Area and surrounding regions, Ontario, including{' '}
                  {businessConfig.location.suburbsServed.join(', ')}.
                </p>
              </div>
              <div>
                <h3 className="text-[15px] font-bold text-navy">How do I get a quote?</h3>
                <p className="mt-1 text-[14px] leading-[1.7] text-muted">
                                   Call, WhatsApp or use the contact form on our homepage.
                  Tell us the property type, size, location and timing, and we will confirm scope and price.
                </p>
              </div>
              <div>
                <h3 className="text-[15px] font-bold text-navy">When are you available?</h3>
                <p className="mt-1 text-[14px] leading-[1.7] text-muted">
                  {businessConfig.operatingHours.weekdays}. {businessConfig.operatingHours.saturday}.{' '}
                  {businessConfig.operatingHours.note}.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-navy/10 pt-8">
          <h2 className="text-[20px] font-extrabold tracking-[-0.02em] text-navy">Other cleaning services in Toronto &amp; GTA</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <li key={s.id}>
                <a href={`/${s.slug}`} className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-azure hover:text-navy">
                  {s.title} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </main>
  );
};