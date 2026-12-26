/**
 * CENTRAL BUSINESS CONFIGURATION
 * 
 * All components across the website consume this central configuration.
 */

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  twitter?: string;
}

export interface BusinessConfig {
  companyName: string;
   ceo: string;
  managingDirector: string;
  tagline: string;
  taglineSubtitle: string;
  shortDescription: string;
  location: {
    city: string;
    country: string;
    fullDisplay: string;
    suburbsServed: string[];
  };
  contact: {
    whatsappNumber: string;
    whatsappDisplay: string;
    secondaryWhatsappNumber: string;
    secondaryWhatsappDisplay: string;
    phoneNumber: string;
    phoneDisplay: string;
    secondPhoneNumber: string;
    secondPhoneDisplay: string;
    email: string;
    physicalAddress: string;
  };
  operatingHours: {
    weekdays: string;
    saturday: string;
    sunday: string;
    note: string;
  };
  social: SocialLinks;
}

export const businessConfig: BusinessConfig = {
  companyName: "ID Cleaning Solutions",
  ceo: 'Dinesh Mazorodze',
  managingDirector: "Innocent Chirombe",
  tagline: "Built Clean. Ready for What's Next.",
  taglineSubtitle: "Professional Cleaning Services Across the Greater Toronto Area, Ontario",
  shortDescription:
    "ID Cleaning Solutions is a Toronto, Ontario cleaning company. We specialize in post-construction cleanups for new buildings, high-rise developments, townhouses, and large-scale residential projects, plus office and commercial after-hours or overnight contract cleaning for businesses across the Greater Toronto Area and surrounding regions.",
  location: {
    city: "Toronto",
    country: "Canada",
    fullDisplay: "GREATER TORONTO AREA & SURROUNDING REGIONS, ONTARIO, CANADA",
    suburbsServed: [
      "Toronto",
      "Mississauga",
      "Brampton",
      "Vaughan",
      "Markham",
      "Richmond Hill",
      "Oakville",
      "Burlington",
      "Pickering",
      "Ajax",
      "Whitby",
      "Oshawa"
    ],
  },
  contact: {
    whatsappNumber: "14169909420",
    whatsappDisplay: "+1 (416) 990-9420",
    secondaryWhatsappNumber: "14372439114",
    secondaryWhatsappDisplay: "+1 (437) 243-9114",
    phoneNumber: "+14372439114",
    phoneDisplay: "+1 (437) 243-9114",
    secondPhoneNumber: "+14169909420",
    secondPhoneDisplay: "+1 (416) 990-9420",
    email: "admin@idcleaningsolutions.ca",
    physicalAddress: "509-16 Carluke Cres, North York, Toronto, ON M2L 2H9, Canada"
  },
  operatingHours: {
    weekdays: "Monday – Friday: 7:30 AM – 5:30 PM",
    saturday: "Saturday: 8:00 AM – 3:00 PM",
    sunday: "Sunday: Available by prior appointment",
    note: "Flexible scheduling across the Greater Toronto Area and surrounding regions, Ontario",
  },
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    twitter: "",
  },
};

export const isWhatsAppConfigured = (number: string): boolean => {
  const cleaned = number.replace(/[^0-9]/g, "");
  return cleaned.length >= 8 && !number.includes("EDIT_");
};

export const isPhoneConfigured = (number: string): boolean => {
  return Boolean(number && number.trim() !== "" && !number.includes("EDIT_"));
};

export const isEmailConfigured = (email: string): boolean => {
  return Boolean(email && email.includes("@") && !email.includes("EDIT_"));
};