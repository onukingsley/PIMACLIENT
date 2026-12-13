import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Pill, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/subscription', label: 'Subscription' },
    { to: '/onboarding', label: 'Get Started' },
    { to: '/demo', label: 'Demo' },
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
];

export default function NavHeader() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => { setOpen(false); }, [location.pathname]);

    return (
        <header
            className={`sticky top-0 z-50 transition-all duration-200 ${
                scrolled
                    ? 'bg-background/90 backdrop-blur-md border-b shadow-sm'
                    : 'bg-background border-b border-transparent'
            }`}
        >
            <div className="container mx-auto px-4 flex items-center justify-between h-[76px]">
                {/* Brand */}
                <Link to="/" className="flex items-center gap-2.5 group">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center shadow-md shadow-teal-500/25 group-hover:shadow-lg group-hover:shadow-teal-500/30 transition-shadow">
                        <Pill className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <div className="font-extrabold text-xl leading-none tracking-tight">PIMA</div>
                        <div className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase mt-0.5">
                            Pharmacy Inventory
                        </div>
                    </div>
                </Link>

                {/* Desktop nav */}
                <nav className="hidden lg:flex items-center gap-1">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.to === '/'}
                            className={({ isActive }) =>
                                `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                    isActive
                                        ? 'text-primary bg-primary/10'
                                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                                }`
                            }
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </nav>

                {/* Desktop actions */}
                <div className="hidden lg:flex items-center gap-2">
                    <Button asChild variant="outline" size="sm">
                        <Link to="/login">Log In</Link>
                    </Button>
                    <Button asChild size="sm" className="shadow-sm">
                        <Link to="/onboarding">
                            Get Started <LayoutDashboard className="w-4 h-4 ml-1.5" />
                        </Link>
                    </Button>
                </div>

                {/* Mobile toggle */}
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setOpen(!open)}
                    className="lg:hidden"
                    aria-label="Toggle menu"
                    aria-expanded={open}
                >
                    {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </Button>
            </div>

            {/* Mobile menu */}
            {open && (
                <div className="lg:hidden border-t bg-background px-4 pt-2 pb-4 space-y-1 animate-in slide-in-from-top-2 duration-200">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.to === '/'}
                            className={({ isActive }) =>
                                `block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                                    isActive
                                        ? 'text-primary bg-primary/10'
                                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                                }`
                            }
                        >
                            {link.label}
                        </NavLink>
                    ))}

                    <div className="pt-3 mt-2 border-t flex flex-col gap-2">
                        <Button asChild variant="outline" size="sm" className="w-full">
                            <Link to="/login">Log In</Link>
                        </Button>
                        <Button asChild size="sm" className="w-full">
                            <Link to="/onboarding">Get Started</Link>
                        </Button>
                    </div>
                </div>
            )}
        </header>
    );
}