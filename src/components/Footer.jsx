import { Link } from 'react-router-dom';
import { Globe, Heart, MessageCircle, Zap } from 'lucide-react';

const links = [
  { to: '/products', label: 'Shop' },
  { to: '/profile/orders', label: 'My Orders' },
  { to: '/wishlist', label: 'Wishlist' },
  { to: '/profile', label: 'Profile' },
];
const social = [Globe, MessageCircle, Heart];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="mx-auto grid w-full max-w-[1600px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2 text-2xl font-bold text-accent"><Zap size={28} /> Koda Store</p>
          <p className="mt-4 max-w-md text-muted">
            Shop the future, delivered today. Premium products at the best prices with fast delivery across Egypt.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-fg">Quick Links</h3>
          <ul className="mt-4 space-y-3">
            {links.map((l) => <li key={l.to}><Link to={l.to} className="text-muted hover:text-accent">{l.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-fg">Follow Us</h3>
          <div className="mt-4 flex gap-3">
            {social.map((Icon, i) => (
              <span key={i} className="grid h-12 w-12 place-items-center rounded-full bg-surface-2 text-fg-soft"><Icon size={20} /></span>
            ))}
          </div>
        </div>
      </div>
      <p className="border-t border-line py-6 text-center text-muted">© 2026 Koda Store. All rights reserved.</p>
    </footer>
  );
}
