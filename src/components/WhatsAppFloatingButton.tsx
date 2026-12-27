import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { businessConfig } from '../config/business';

const firstName = (fullName: string) => fullName.split(' ')[0];

const contacts = [
  {
    name: firstName(businessConfig.ceo),
    number: businessConfig.contact.whatsappNumber.replace(/\D/g, ''),
    display: businessConfig.contact.whatsappDisplay,
  },
  {
    name: firstName(businessConfig.managingDirector),
    number: businessConfig.contact.secondaryWhatsappNumber.replace(/\D/g, ''),
    display: businessConfig.contact.secondaryWhatsappDisplay,
  },
];

interface WhatsAppFloatingButtonProps {
  onQuoteClick: () => void;
}

export const WhatsAppFloatingButton = (_props: WhatsAppFloatingButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const open = () => setIsOpen(true);
    window.addEventListener('open-whatsapp', open);
    return () => window.removeEventListener('open-whatsapp', open);
  }, []);

  return (
    <aside aria-label="Quick contact" className="fixed bottom-5 right-5 z-40 sm:bottom-6 sm:right-6">
      {isOpen && (
        <div className="mb-3 w-64 rounded-2xl bg-white p-3 shadow-elevated">
          <p className="px-2 pb-2 text-[13px] font-semibold text-navy">Chat on WhatsApp</p>
          {contacts.map((c) => (
            <a
              key={c.number}
              href={`https://wa.me/${c.number}?text=${encodeURIComponent(
                `Hello ${c.name}, I would like to inquire about ${businessConfig.companyName} services in ${businessConfig.location.city}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl px-2 py-2 hover:bg-ivory"
            >
              <span className="block text-[13px] font-semibold text-navy">{c.name}</span>
              <span className="block text-[12px] text-navy/60">{c.display}</span>
            </a>
          ))}
        </div>
      )}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Contact the team on WhatsApp"
        className="relative ml-auto flex items-center justify-center rounded-full bg-[#25D366] p-3.5 text-navy shadow-elevated transition-colors hover:bg-[#1EBE5B]"
      >
        {!isOpen && (
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25 [animation-duration:5.5s]"
          />
        )}
                    {isOpen ? <X className="relative h-6 w-6" /> : <FaWhatsapp className="relative h-6 w-6" />}
      </button>
    </aside>
  );
};