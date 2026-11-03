import { Link } from 'react-router-dom';
import {
    Pill, Mail, Phone, MapPin,
    Facebook, Twitter, Instagram, Linkedin,
    ShieldCheck, ArrowRight,
} from 'lucide-react';

const columns = [
    {
        title: 'Product',
        links: [
            { label: 'Features', to: '/#features' },
            { label: 'Pricing', to: '/subscription' },
            { label: 'Get Started', to: '/onboarding' },
            { label: 'Roadmap', to: '/about' },
        ],
    },
    {
        title: 'Company',
        links: [
            { label: 'About Us', to: '/about' },
            { label: 'Contact', to: '/contact' },
            { label: 'Careers', to: '/about' },
            { label: 'Blog', to: '/about' },
        ],
    },
    {
        title: 'Support',
        links: [
            { label: 'Help Center', to: '/contact' },
            { label: 'Book a Demo', to: '/contact' },
            { label: 'System Status', to: '/contact' },
            { label: 'Report a Bug', to: '/contact' },
        ],
    },
];

export default function Footer() {
    return (
        <footer className="pima-footer">
            {/* CTA strip on top of footer */}
            <div className="footer-cta">
                <div className="container footer-cta-inner">
                    <div>
                        <h3>Still deciding? Talk to us.</h3>
                        <p>Book a 15-minute walkthrough with our team. No pressure, no commitment.</p>
                    </div>
                    <Link to="/contact" className="btn btn-primary btn-lg">
                        Book a demo <ArrowRight size={16} />
                    </Link>
                </div>
            </div>

            {/* Main footer */}
            <div className="container footer-main">
                {/* Brand column */}
                <div className="footer-brand">
                    <Link to="/" className="footer-logo">
                        <span className="logo-mark"><Pill size={18} /></span>
                        <span className="logo-text">PIMA</span>
                    </Link>
                    <p className="footer-tagline">
                        The pharmacy inventory management platform built for Nigerian
                        pharmacies — track stock, profit, and expiries from one dashboard.
                    </p>

                    <ul className="footer-contact">
                        <li><Mail size={15} /> hello@pima.app</li>
                        <li><Phone size={15} /> +234 800 000 0000</li>
                        <li><MapPin size={15} /> 12 Admiralty Way, Lekki, Lagos</li>
                    </ul>

                    <div className="footer-socials">
                        <a href="#" aria-label="Facebook"><Facebook size={16} /></a>
                        <a href="#" aria-label="Twitter"><Twitter size={16} /></a>
                        <a href="#" aria-label="Instagram"><Instagram size={16} /></a>
                        <a href="#" aria-label="LinkedIn"><Linkedin size={16} /></a>
                    </div>
                </div>

                {/* Link columns */}
                {columns.map((col) => (
                    <div key={col.title} className="footer-col">
                        <h4>{col.title}</h4>
                        <ul>
                            {col.links.map((l) => (
                                <li key={l.label}>
                                    <Link to={l.to}>{l.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Bottom bar */}
            <div className="footer-bottom">
                <div className="container footer-bottom-inner">
                    <p>© {new Date().getFullYear()} PIMA Technologies Ltd. All rights reserved.</p>
                    <div className="footer-legal">
                        <Link to="/contact">Privacy Policy</Link>
                        <span>·</span>
                        <Link to="/contact">Terms of Service</Link>
                        <span>·</span>
                        <span className="footer-secure">
              <ShieldCheck size={14} /> PCI-DSS compliant
            </span>
                    </div>
                </div>
            </div>

            <style>{`
        .pima-footer {
          background: #0b1220;
          color: #cbd5e1;
          margin-top: 0;
        }

        /* CTA strip */
        .footer-cta {
          background: linear-gradient(135deg, #0f766e 0%, #0d9488 55%, #14b8a6 100%);
          color: #fff;
        }
        .footer-cta-inner {
          padding: 56px 24px;
          display: flex; align-items: center; justify-content: space-between;
          gap: 24px; flex-wrap: wrap;
        }
        .footer-cta-inner h3 {
          font-size: clamp(22px, 2.8vw, 30px);
          font-weight: 800; letter-spacing: -0.02em; margin: 0 0 6px;
        }
        .footer-cta-inner p {
          margin: 0; font-size: 15px; opacity: 0.9;
        }

        /* Main */
        .footer-main {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1fr;
          gap: 48px;
          padding: 72px 24px 56px;
        }

        /* Brand */
        .footer-logo {
          display: inline-flex; align-items: center; gap: 10px;
          margin-bottom: 18px; color: #fff; text-decoration: none;
        }
        .logo-mark {
          width: 36px; height: 36px; border-radius: 9px;
          background: var(--primary); display: flex;
          align-items: center; justify-content: center; color: #fff;
        }
        .logo-text {
          font-size: 20px; font-weight: 900; letter-spacing: -0.02em;
        }
        .footer-tagline {
          font-size: 14px; line-height: 1.7; color: #94a3b8;
          max-width: 340px; margin: 0 0 24px;
        }
        .footer-contact {
          list-style: none; padding: 0; margin: 0 0 24px;
          display: flex; flex-direction: column; gap: 10px;
          font-size: 13.5px; color: #cbd5e1;
        }
        .footer-contact li {
          display: flex; align-items: center; gap: 10px;
        }
        .footer-contact li svg { color: var(--primary); flex-shrink: 0; }

        /* Socials */
        .footer-socials { display: flex; gap: 10px; }
        .footer-socials a {
          width: 36px; height: 36px; border-radius: 9px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.08);
          display: flex; align-items: center; justify-content: center;
          color: #cbd5e1; transition: all .2s ease;
        }
        .footer-socials a:hover {
          background: var(--primary); color: #fff;
          border-color: var(--primary); transform: translateY(-2px);
        }

        /* Link columns */
        .footer-col h4 {
          font-size: 13px; font-weight: 800; letter-spacing: 0.08em;
          text-transform: uppercase; color: #fff; margin: 0 0 18px;
        }
        .footer-col ul { list-style: none; padding: 0; margin: 0; }
        .footer-col li { margin-bottom: 12px; }
        .footer-col a {
          color: #94a3b8; font-size: 14px; text-decoration: none;
          transition: color .2s ease;
        }
        .footer-col a:hover { color: var(--primary); }

        /* Bottom */
        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.08);
        }
        .footer-bottom-inner {
          padding: 22px 24px;
          display: flex; align-items: center; justify-content: space-between;
          gap: 16px; flex-wrap: wrap;
          font-size: 13px; color: #94a3b8;
        }
        .footer-bottom-inner p { margin: 0; }
        .footer-legal {
          display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
        }
        .footer-legal a {
          color: #94a3b8; text-decoration: none; transition: color .2s ease;
        }
        .footer-legal a:hover { color: #fff; }
        .footer-secure {
          display: inline-flex; align-items: center; gap: 6px;
          color: var(--primary);
        }

        /* Responsive */
        @media (max-width: 900px) {
          .footer-main {
            grid-template-columns: 1fr 1fr;
            gap: 40px;
          }
        }
        @media (max-width: 600px) {
          .footer-main { grid-template-columns: 1fr; padding: 56px 24px 40px; }
          .footer-bottom-inner { flex-direction: column; text-align: center; }
          .footer-cta-inner { flex-direction: column; align-items: flex-start; }
        }
      `}</style>
        </footer>
    );
}