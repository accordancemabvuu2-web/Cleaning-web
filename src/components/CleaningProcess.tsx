import { Container } from './ui/Container';
import { Reveal } from './ui/Reveal';
import { SectionIntro } from './ui/SectionIntro';

interface CleaningProcessProps {
  onQuoteClick: () => void;
}

const steps = [
  {
    title: 'Get in Touch',
    description: 'Contact us through WhatsApp, phone, or our online quote form and tell us what cleaning you need.',
  },
  {
    title: 'Discuss Your Requirements',
    description: 'Tell us about the project size, Toronto-area location, priority areas, and target handover date.',
  },
  {
    title: 'Request Your Quote',
    description: 'Receive a clear quotation and timeline based strictly on your tailored cleaning requirements.',
  },
];

export const CleaningProcess = (_props: CleaningProcessProps) => (
  <section id="process" className="bg-navy py-14 text-white sm:py-16 lg:py-20">
    <Container>
      <SectionIntro
        tone="dark"
        label="How it works"
        title="Getting Started Is Simple"
        description="Booking professional cleaning shouldn't be stressful. We make the inquiry process clear, friendly, and swift."
      />

      <Reveal className="mt-9 grid grid-cols-1 gap-x-10 gap-y-6 border-t border-white/20 pt-7 sm:grid-cols-3 lg:mt-11">
        {steps.map((step, index) => (
          <div key={step.title}>
            <span className="text-[12px] font-semibold uppercase tracking-[0.18em] tabular text-[#A9C4F0]">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-2.5 text-[18px] font-bold text-white">{step.title}</h3>
            <p className="mt-1.5 max-w-[38ch] text-[13.5px] leading-[1.7] text-white/75">{step.description}</p>
          </div>
        ))}
      </Reveal>
    </Container>
  </section>
);