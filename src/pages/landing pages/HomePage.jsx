import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Copy, Check, Play, EyeOff, Shield, User, Crown, ExternalLink } from 'lucide-react';

import {
    Package, TrendingUp, BellRing, ShieldCheck, BarChart3, Users,
    Receipt, Boxes, Truck, ArrowRight, CheckCircle2, Star, Quote,
    ChevronDown, Clock, Zap, Lock, Smartphone, Sparkles, Menu,
    Stethoscope, Activity, Search, Eye, ChevronRight, RefreshCw,
    FileText, UserPlus, Calendar, TrendingDown, AlertCircle,
    Download, Printer, MoreVertical, Filter, PieChart, BarChart3 as BarIcon,
} from 'lucide-react';
import HeroSlider from '/src/components/common/HeroSlide.jsx';
import NavHeader from '../../components/common/NavHeader.jsx';
import Footer from '../../components/common/Footer.jsx';

/* ---------------------------------------------------------------
   DATA
--------------------------------------------------------------- */
const features = [
    {
        icon: Package,
        title: 'Drug Inventory',
        desc: 'Track every SKU in real time — quantities, batches, suppliers, and reorder points — across all your branches.',
        color: 'bg-teal-500',
    },
    {
        icon: BarChart3,
        title: 'Profit & Expense Analytics',
        desc: 'See exactly where your money goes. Real-time dashboards reveal profit margins, expense trends, and top-selling drugs.',
        color: 'bg-sky-500',
    },
    {
        icon: BellRing,
        title: 'Expiry Tracking',
        desc: 'Automated alerts warn you weeks before stock expires, so you can discount, return, or redistribute before it becomes waste.',
        color: 'bg-amber-500',
    },
    {
        icon: Receipt,
        title: 'Sales & Receipts',
        desc: 'Ring up sales in seconds, print receipts, and reconcile daily takings — even with intermittent internet.',
        color: 'bg-violet-500',
    },
    {
        icon: Boxes,
        title: 'Multi-Branch Sync',
        desc: 'Manage multiple pharmacy branches from one account. Move stock, compare performance, and share staff access.',
        color: 'bg-emerald-500',
    },
    {
        icon: Users,
        title: 'Staff & Roles',
        desc: 'Give cashiers, pharmacists, and managers exactly the access they need. Full audit trail for accountability.',
        color: 'bg-rose-500',
    },
];

const steps = [
    {
        icon: UserPlus,
        title: 'Create your account',
        desc: 'Sign up in under 2 minutes. No credit card required to start.',
    },
    {
        icon: Package,
        title: 'Add your drugs',
        desc: 'Import from Excel or add manually. We pre-fill common drug names and categories.',
    },
    {
        icon: Zap,
        title: 'Start selling',
        desc: 'Ring up sales, track profit, and get expiry alerts — all from day one.',
    },
];

const stats = [
    { value: '1,200+', label: 'Pharmacies onboarded', icon: Users, trend: 12, positive: true },
    { value: '₦4.8B+', label: 'Sales tracked', icon: TrendingUp, trend: 22, positive: true },
    { value: '99.9%', label: 'Uptime', icon: Activity, trend: 0.2, positive: true },
    { value: '4.9/5', label: 'Customer rating', icon: Star, trend: 4, positive: true },
];

const testimonials = [
    {
        quote: 'Before PIMA, I was losing money to expired drugs every month. Now I get alerts 60 days ahead and I actually recover the stock. This paid for itself in the first month.',
        name: 'Adaeze Okafor',
        role: 'Owner, GreenCross Pharmacy, Enugu',
        avatar: 'AO',
        rating: 5,
    },
    {
        quote: 'The profit dashboard changed how I buy. I can see which drugs actually make money and which ones just sit on the shelf. My margins are up 22%.',
        name: 'Ibrahim Musa',
        role: 'Manager, HealthPlus Branch, Kano',
        avatar: 'IM',
        rating: 5,
    },
    {
        quote: "Managing three branches used to mean three separate notebooks. Now it's one screen. My staff learned it in an afternoon.",
        name: 'Chinelo Eze',
        role: 'Director, MedPlus Group, Lagos',
        avatar: 'CE',
        rating: 5,
    },
];

const faqs = [
    {
        q: 'Do I need internet to use PIMA?',
        a: 'PIMA works offline for sales and inventory. Once you reconnect, everything syncs automatically. You never lose a sale because of a network drop.',
    },
    {
        q: 'Can I manage more than one branch?',
        a: 'Yes. Every plan above Starter supports multiple branches under one account, with per-branch stock, staff, and reports.',
    },
    {
        q: 'Is my data secure?',
        a: 'All data is encrypted in transit and at rest. We run on infrastructure with 99.9% uptime, daily backups, and role-based access control.',
    },
    {
        q: 'Do you offer training and support?',
        a: 'Yes — every paid plan includes onboarding support, and Growth and above include priority phone/WhatsApp support and staff training.',
    },
    {
        q: 'Can I upgrade or downgrade later?',
        a: 'Anytime. Changes take effect on your next billing cycle, and we prorate the difference.',
    },
];

const previewPlans = [
    {
        name: 'Starter',
        price: '₦4,500',
        period: '/month',
        tagline: 'For single-branch pharmacies getting started.',
        features: ['1 branch', 'Up to 1,000 drugs', 'Sales & receipts', 'Expiry alerts', 'Email support'],
        highlighted: false,
    },
    {
        name: 'Growth',
        price: '₦9,500',
        period: '/month',
        tagline: 'For growing pharmacies that need analytics.',
        features: ['Up to 3 branches', 'Unlimited drugs', 'Profit & expense analytics', 'Staff roles & audit trail', 'Priority WhatsApp support'],
        highlighted: true,
    },
    {
        name: 'Enterprise',
        price: 'Custom',
        period: '',
        tagline: 'For pharmacy groups and chains.',
        features: ['Unlimited branches', 'Advanced analytics & exports', 'Dedicated account manager', 'On-site training', 'Custom integrations'],
        highlighted: false,
    },
];

/* ---------------------------------------------------------------
   HOME PAGE
--------------------------------------------------------------- */
export default function Home() {
    return (
        <>
            <NavHeader />
            <HeroSlider />
            <FeaturesSection />
            <DemoSection/>
            <HowItWorks />

            <Testimonials />
            <PricingPreview />
            <StatsBand />

            <FAQ />
            <GetStartedCTA />
            <Footer />
        </>
    );
}

/* ---------------------------------------------------------------
   FEATURES — mirrors DoctorDashboard "My Patients" grid
--------------------------------------------------------------- */
function FeaturesSection() {
    return (
        <section className="py-16 bg-background" id="features">
            <div className="container mx-auto px-4">
                <SectionHeading
                    eyebrow="Everything you need"
                    title="One platform. Every pharmacy workflow."
                    subtitle="PIMA replaces the notebooks, spreadsheets, and guesswork with a single, reliable system built for the way Nigerian pharmacies actually work."
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((f) => {
                        const Icon = f.icon;
                        return (
                            <Card
                                key={f.title}
                                className="p-6 group hover:shadow-lg hover:-translate-y-1 hover:border-primary/50 transition-all duration-300 cursor-pointer"
                            >
                                <div className={`w-12 h-12 rounded-xl ${f.color} flex items-center justify-center mb-4 shadow-sm`}>
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-lg font-bold mb-2 tracking-tight">{f.title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                                <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                    Learn more <ArrowRight className="w-3 h-3" />
                                </div>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   HOW IT WORKS — mirrors "Pending Consultations" step cards
--------------------------------------------------------------- */
function HowItWorks() {
    return (
        <section className="py-16 bg-muted/40">
            <div className="container mx-auto px-4">
                <SectionHeading
                    eyebrow="Up and running in a day"
                    title="From signup to selling in three steps"
                    subtitle="No consultants. No long setup. Most pharmacies are fully operational on PIMA within a single afternoon."
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                    {steps.map((s, i) => {
                        const Icon = s.icon;
                        return (
                            <div key={s.title} className="relative">
                                <Card className="p-6 h-full hover:shadow-lg hover:border-primary/50 transition-all duration-300">
                                    <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-extrabold tracking-widest text-primary">
                      STEP {String(i + 1).padStart(2, '0')}
                    </span>
                                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                            <Icon className="w-5 h-5 text-primary" />
                                        </div>
                                    </div>
                                    <h3 className="text-lg font-bold mb-2 tracking-tight">{s.title}</h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                                </Card>
                                {i < steps.length - 1 && (
                                    <div className="hidden md:flex absolute top-1/2 -right-3 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-background border items-center justify-center shadow-sm">
                                        <ChevronRight className="w-3 h-3 text-primary" />
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   STATS BAND — mirrors StatCard grid with trend indicators
--------------------------------------------------------------- */
function StatsBand() {
    return (
        <section className="py-16 bg-gradient-to-r from-teal-600 via-teal-500 to-teal-400">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {stats.map((s) => {
                        const Icon = s.icon;
                        return (
                            <Card key={s.label} className="p-5 bg-white/10 backdrop-blur border-white/20 text-white">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                                        <Icon className="w-5 h-5 text-white" />
                                    </div>
                                    {s.trend > 0 && (
                                        <div className="flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-white/20">
                                            {s.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                            {s.trend}%
                                        </div>
                                    )}
                                </div>
                                <div className="text-2xl sm:text-3xl font-extrabold tracking-tight">{s.value}</div>
                                <div className="text-xs sm:text-sm opacity-90 font-medium mt-1">{s.label}</div>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   TESTIMONIALS — mirrors "Recent Diagnoses" card list
--------------------------------------------------------------- */
function Testimonials() {
    return (
        <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
                <SectionHeading
                    eyebrow="Trusted by pharmacists"
                    title="Real pharmacies. Real results."
                    subtitle="Hundreds of pharmacy owners across Nigeria run their business on PIMA every day."
                />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {testimonials.map((t) => (
                        <Card key={t.name} className="p-6 flex flex-col hover:shadow-lg hover:border-primary/50 transition-all duration-300">
                            <Quote className="w-7 h-7 text-primary/30 mb-3" />
                            <div className="flex gap-1 mb-3">
                                {Array.from({ length: t.rating }).map((_, i) => (
                                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                                ))}
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-5">{t.quote}</p>
                            <div className="flex items-center gap-3 pt-4 border-t">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                    <span className="text-sm font-semibold text-primary">{t.avatar}</span>
                                </div>
                                <div className="min-w-0">
                                    <div className="text-sm font-semibold truncate">{t.name}</div>
                                    <div className="text-xs text-muted-foreground truncate">{t.role}</div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   PRICING PREVIEW — mirrors highlighted card pattern
--------------------------------------------------------------- */
function PricingPreview() {
    return (
        <section className="py-16 bg-muted/40" id="pricing">
            <div className="container mx-auto px-4">
                <SectionHeading
                    eyebrow="Simple pricing"
                    title="Plans that grow with your pharmacy"
                    subtitle="No hidden fees. Cancel anytime. All prices in Nigerian naira."
                />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                    {previewPlans.map((plan) => (
                        <Card
                            key={plan.name}
                            className={`p-7 flex flex-col relative transition-all duration-300 ${
                                plan.highlighted
                                    ? 'border-2 border-primary shadow-xl lg:-translate-y-1.5'
                                    : 'hover:shadow-lg hover:border-primary/40'
                            }`}
                        >
                            {plan.highlighted && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[11px] font-bold px-3 py-1 rounded-full tracking-wide">
                                    MOST POPULAR
                                </div>
                            )}
                            <h3 className="text-xl font-extrabold mb-1">{plan.name}</h3>
                            <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{plan.tagline}</p>
                            <div className="text-4xl font-extrabold tracking-tight mb-6">
                                {plan.price}
                                {plan.period && <span className="text-sm font-medium text-muted-foreground">{plan.period}</span>}
                            </div>
                            <ul className="space-y-2.5 mb-7 flex-1">
                                {plan.features.map((f) => (
                                    <li key={f} className="flex items-center gap-2.5 text-sm">
                                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                                        <span>{f}</span>
                                    </li>
                                ))}
                            </ul>
                            <Button
                                asChild
                                variant={plan.highlighted ? 'default' : 'outline'}
                                className="w-full"
                                size="lg"
                            >
                                <Link to="/onboarding">Get started</Link>
                            </Button>
                        </Card>
                    ))}
                </div>

                <div className="text-center mt-8">
                    <Button asChild variant="ghost">
                        <Link to="/subscription">
                            Compare all plans <ArrowRight className="w-4 h-4 ml-1" />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   FAQ — mirrors DoctorDashboard empty-state collapsible pattern
--------------------------------------------------------------- */
function FAQ() {
    const [open, setOpen] = useState(0);
    return (
        <section className="py-16 bg-background">
            <div className="container mx-auto px-4 max-w-3xl">
                <SectionHeading
                    eyebrow="Questions"
                    title="Frequently asked questions"
                    subtitle="Everything you need to know before getting started."
                />

                <div className="space-y-3">
                    {faqs.map((f, i) => {
                        const isOpen = open === i;
                        return (
                            <Card
                                key={f.q}
                                className={`overflow-hidden transition-all duration-200 ${
                                    isOpen ? 'border-primary/50 shadow-sm' : 'hover:border-primary/30'
                                }`}
                            >
                                <button
                                    className="w-full text-left bg-transparent border-none px-5 py-4 flex items-center justify-between gap-3 font-semibold text-sm cursor-pointer"
                                    onClick={() => setOpen(isOpen ? -1 : i)}
                                    aria-expanded={isOpen}
                                >
                                    <span>{f.q}</span>
                                    <ChevronDown
                                        className={`w-4 h-4 text-primary flex-shrink-0 transition-transform duration-200 ${
                                            isOpen ? 'rotate-180' : ''
                                        }`}
                                    />
                                </button>
                                {isOpen && (
                                    <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{f.a}</div>
                                )}
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   GET STARTED CTA — mirrors Quick Actions gradient button
--------------------------------------------------------------- */
function GetStartedCTA() {
    return (
        <section className="py-16 pb-24">
            <div className="container mx-auto px-4">
                <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-teal-700 via-teal-600 to-teal-500 text-white p-8 sm:p-14">
                    <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-white/10 blur-2xl pointer-events-none" />
                    <div className="absolute -bottom-40 -left-20 w-80 h-80 rounded-full bg-amber-400/20 blur-2xl pointer-events-none" />

                    <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 bg-white/15 border border-white/25 text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
              <Sparkles className="w-3.5 h-3.5" /> Free 14-day trial · No card required
            </span>
                        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3 leading-tight">
                            Ready to run a tighter pharmacy?
                        </h2>
                        <p className="text-base leading-relaxed opacity-90 mb-7">
                            Join hundreds of pharmacy owners using PIMA to stop leaks, track profit,
                            and never lose money to expired stock again.
                        </p>
                        <div className="flex flex-wrap gap-3 mb-7">
                            <Button asChild size="lg" className="bg-white text-teal-700 hover:bg-slate-50">
                                <Link to="/onboarding">
                                    Start free onboarding <ArrowRight className="w-4 h-4 ml-1" />
                                </Link>
                            </Button>
                            <Button asChild size="lg" variant="outline" className="border-white/50 text-white bg-transparent hover:bg-white/10 hover:text-white">
                                <Link to="/contact">Talk to sales</Link>
                            </Button>
                        </div>
                        <div className="flex flex-wrap gap-5 text-xs opacity-85">
                            <span className="inline-flex items-center gap-1.5"><Lock className="w-3.5 h-3.5" /> Bank-grade security</span>
                            <span className="inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> Set up in a day</span>
                            <span className="inline-flex items-center gap-1.5"><Smartphone className="w-3.5 h-3.5" /> Works on any device</span>
                        </div>
                    </div>
                </Card>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   SHARED SECTION HEADING
--------------------------------------------------------------- */
function SectionHeading({ eyebrow, title, subtitle }) {
    return (
        <div className="text-center max-w-2xl mx-auto mb-12">
      <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-primary mb-3">
        {eyebrow}
      </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight mb-3 leading-tight">
                {title}
            </h2>
            {subtitle && (
                <p className="text-base text-muted-foreground leading-relaxed">{subtitle}</p>
            )}
        </div>
    );
}

/* ---------------------------------------------------------------
   DEMO CREDENTIALS DATA
--------------------------------------------------------------- */
const DEMO_ACCOUNTS = [
    {
        role: 'Sales',
        username: 'sales_demo',
        password: 'SalesDemo2025!',
        icon: User,
        color: 'bg-sky-500',
        blurb: 'Ring up sales, print receipts, and view the daily till.',
    },
    {
        role: 'Admin',
        username: 'admin_demo',
        password: 'AdminDemo2025!',
        icon: Shield,
        color: 'bg-teal-500',
        blurb: 'Full access: inventory, reports, staff, and settings.',
    },
    {
        role: 'Manager',
        username: 'manager_demo',
        password: 'ManagerDemo2025!',
        icon: Users,
        color: 'bg-violet-500',
        blurb: 'Manage branches, approve returns, review performance.',
    },
];

/* ---------------------------------------------------------------
   DEMO SECTION
--------------------------------------------------------------- */
export function DemoSection() {
    return (
        <section className="py-16 bg-background" id="demo">
            <div className="container mx-auto px-4">
                <SectionHeading
                    eyebrow="Try before you buy"
                    title="See PIMA in action — no signup required"
                    subtitle="Launch a fully loaded sandbox with real drugs, real receipts, and real reports. Pick the role you want to explore."
                />

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">
                    {/* Left: demo accounts */}
                    <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {DEMO_ACCOUNTS.map((acct) => (
                            <DemoAccountCard key={acct.role} account={acct} />
                        ))}
                    </div>

                    {/* Right: launch panel */}
                    <div className="lg:col-span-2">
                        <DemoLaunchPanel />
                    </div>
                </div>

                {/* Trust strip */}
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-8 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-teal-600" />
            Sample data preloaded
          </span>
                    <span className="inline-flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-teal-600" />
            Full feature access
          </span>
                    <span className="inline-flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-teal-600" />
            No credit card
          </span>
                    <span className="inline-flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-teal-600" />
            Resets every 24 hours
          </span>
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   DEMO ACCOUNT CARD (with copy + reveal password)
--------------------------------------------------------------- */
function DemoAccountCard({ account }) {
    const [showPw, setShowPw] = useState(false);
    const [copied, setCopied] = useState(null);
    const Icon = account.icon;

    const copy = async (label, value) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(label);
            setTimeout(() => setCopied(null), 1600);
        } catch {
            /* clipboard not available — silently ignore */
        }
    };

    return (
        <Card className="p-5 flex flex-col h-full hover:shadow-lg hover:border-primary/40 transition-all duration-300">
            <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-lg ${account.color} flex items-center justify-center shadow-sm`}>
                    <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                    <div className="text-sm font-bold tracking-tight">{account.role}</div>
                    <div className="text-[11px] text-muted-foreground">Demo account</div>
                </div>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed mb-4">{account.blurb}</p>

            <div className="space-y-2 mt-auto">
                {/* Username */}
                <CredRow
                    label="Username"
                    value={account.username}
                    copied={copied === `${account.role}-user`}
                    onCopy={() => copy(`${account.role}-user`, account.username)}
                />

                {/* Password */}
                <CredRow
                    label="Password"
                    value={showPw ? account.password : '••••••••••••'}
                    copied={copied === `${account.role}-pw`}
                    onCopy={() => copy(`${account.role}-pw`, account.password)}
                    extra={
                        <button
                            type="button"
                            onClick={() => setShowPw((s) => !s)}
                            className="p-1 rounded hover:bg-muted text-muted-foreground"
                            aria-label={showPw ? 'Hide password' : 'Show password'}
                        >
                            {showPw ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                    }
                />
            </div>
        </Card>
    );
}

/* ---------------------------------------------------------------
   CREDENTIAL ROW
--------------------------------------------------------------- */
function CredRow({ label, value, onCopy, copied, extra }) {
    return (
        <div>
            <div className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground mb-1">
                {label}
            </div>
            <div className="flex items-center gap-1 bg-muted/60 border rounded-md px-2 py-1.5">
                <code className="flex-1 text-xs font-mono truncate">{value}</code>
                {extra}
                <button
                    type="button"
                    onClick={onCopy}
                    className="p-1 rounded hover:bg-background text-muted-foreground"
                    aria-label={`Copy ${label}`}
                >
                    {copied ? <Check className="w-3.5 h-3.5 text-teal-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
            </div>
        </div>
    );
}

/* ---------------------------------------------------------------
   LAUNCH PANEL
--------------------------------------------------------------- */
function DemoLaunchPanel() {
    return (
        <Card className="p-7 h-full flex flex-col relative overflow-hidden border-0 bg-gradient-to-br from-teal-700 via-teal-600 to-teal-500 text-white">
            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-amber-400/20 blur-2xl pointer-events-none" />

            <div className="relative z-10 flex flex-col h-full">
        <span className="inline-flex items-center gap-1.5 self-start bg-white/15 border border-white/25 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
          <Play className="w-3.5 h-3.5" /> Live sandbox
        </span>

                <h3 className="text-2xl font-extrabold tracking-tight mb-2 leading-tight">
                    Open the PIMA demo
                </h3>
                <p className="text-sm opacity-90 leading-relaxed mb-5">
                    Explore every screen with realistic sample data. Switch roles mid-session to see
                    how PIMA adapts to each team member.
                </p>

                <ul className="space-y-2 mb-6 text-sm">
                    <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-300 flex-shrink-0" />
                        20 sample drugs + 30 receipts
                    </li>
                    <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-300 flex-shrink-0" />
                        Prebuilt expiry + profit reports
                    </li>
                    <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-300 flex-shrink-0" />
                        3 demo branches already linked
                    </li>
                </ul>

                <div className="mt-auto flex flex-col gap-2">
                    <Link
                        to="/demo"
                        className="inline-flex items-center justify-center gap-2 w-full h-11 rounded-md bg-white text-teal-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
                    >
                        <Play className="w-4 h-4" />
                        Launch live demo
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                        to="/contact"
                        className="inline-flex items-center justify-center gap-2 w-full h-10 rounded-md border border-white/40 text-white text-sm font-medium hover:bg-white/10 transition-colors"
                    >
                        Book a guided walkthrough
                        <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                </div>
            </div>
        </Card>
    );
}