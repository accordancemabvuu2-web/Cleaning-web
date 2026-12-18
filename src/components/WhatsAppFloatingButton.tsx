import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

const contacts = [
  { name: 'Dinesh Mazorodze', number: '14169909420', display: '+1 (416) 990-9420' },
  { name: 'Innocent Chirombe', number: '14372439114', display: '+1 (437) 243-9114' },
];

interface WhatsAppFloatingButtonProps {
  onQuoteClick: () => void;
}

export const WhatsAppFloatingButton = (_props: WhatsAppFloatingButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside aria-label="Quick contact" className="fixed bottom-5 right-5 z-40 sm:bottom-6 sm:right-6">
      {isOpen && (
        <div className="mb-3 w-64 rounded-2xl bg-white p-3 shadow-elevated">
          <p className="px-2 pb-2 text-[13px] font-semibold text-navy">Chat on WhatsApp</p>
          {contacts.map((c) => (
            <a
              key={c.number}
              href={`https://wa.me/${c.number}?text=${encodeURIComponent(
                `Hello ${c.name}, I would like to inquire about ID Cleaning Solutions services in North York, Toronto.`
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
        className="ml-auto flex items-center gap-2 rounded-full bg-navy px-4 py-3.5 text-[13px] font-semibold text-white shadow-elevated transition-colors hover:bg-azure"
      >
        {isOpen ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
        <span className="hidden sm:inline">WhatsApp</span>
      </button>
    </aside>
  );
};