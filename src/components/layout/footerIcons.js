import { Facebook, Instagram, Twitter, Youtube, Linkedin, Globe, MapPin, Mail, Phone } from 'lucide-react';

export { MapPin, Mail, Phone };

export function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="#25d366" d="M12 1.8a10.1 10.1 0 0 0-8.7 15.2L1.8 22.2l5.3-1.4A10.1 10.1 0 1 0 12 1.8z" />
      <Phone x="6.2" y="6.2" width="11.6" height="11.6" color="#fff" strokeWidth={2.6} />
    </svg>
  );
}

export function TeamsIcon(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <circle cx="17.6" cy="6.4" r="2.6" fill="#5059c9" />
      <path fill="#5059c9" d="M13.2 10.6h8.2c.4 0 .6.3.6.6v4.2a4.2 4.2 0 0 1-4.2 4.2h-.1a4.2 4.2 0 0 1-4.2-4.2z" />
      <circle cx="9.6" cy="5.6" r="3.2" fill="#7b83eb" />
      <rect x="1.4" y="8.6" width="13" height="12.2" rx="2" fill="#4b53bc" />
      <path d="M4.9 12.4h6.2M8 12.4v5.6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function PinterestIcon({ size = 16, strokeWidth, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M10 18V7.8h3.2a2.7 2.7 0 0 1 0 5.4H10" />
    </svg>
  );
}

function BehanceIcon() {
  return <span aria-hidden="true" style={{ fontSize: '0.8125rem', fontWeight: 700, lineHeight: 1 }}>Bē</span>;
}

const social = {
  facebook: Facebook,
  instagram: Instagram,
  twitter: Twitter,
  youtube: Youtube,
  linkedin: Linkedin,
  website: Globe,
  behance: BehanceIcon,
  pinterest: PinterestIcon,
};

export const socialIconNames = Object.keys(social);

export function SocialIcon({ name }) {
  const C = social[name];
  return C ? <C size={16} strokeWidth={2} aria-hidden="true" /> : null;
}