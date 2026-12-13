import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
    Play, Eye, EyeOff, Copy, Check, ArrowRight, ArrowLeft, Shield,
    User, Users, Loader2, AlertCircle, Sparkles, Lock, Smartphone,
    Clock, Package, BarChart3, BellRing, Receipt, Boxes, ChevronDown,
    CheckCircle2, MessageCircle, RefreshCw, Zap, TrendingUp, Star,
} from 'lucide-react';
import NavHeader from '../../components/common/NavHeader.jsx';
import Footer from '../../components/common/Footer.jsx';

/* ---------------------------------------------------------------
   DATA
--------------------------------------------------------------- */
const DEMO_ACCOUNTS = [
    {
        id: 'sales',
        role: 'Sales',
        username: 'sales_demo',
        password: 'SalesDemo2025!',
        icon: User,
        color: 'bg-sky-500',
        blurb: 'Ring up sales, print receipts, and reconcile the daily till.',
    },
    {
        id: 'admin',
        role: 'Admin',
        username: 'admin_demo',
        password: 'AdminDemo2025!',
        icon: Shield,
        color: 'bg-teal-500',
        blurb: 'Full access — inventory, reports, staff, and account settings.',
    },
    {
        id: 'manager',
        role: 'Manager',
        username: 'manager_demo',
        password: 'ManagerDemo2025!',
        icon: Users,
        color: 'bg-violet-500',
        blurb: 'Manage branches, approve returns, and review performance.',
    },
];

const EXPLORE_ITEMS = [
    {
        icon: Package,
        title: 'Drug Inventory',
        text: 'Browse 20 sample drugs across 3 branches. Search, filter by batch, and see live stock counts.',
    },
    {
        icon: BarChart3,
        title: 'Profit Analytics',
        text: 'Open the profit dashboard and see prebuilt charts for revenue, expenses, and top sellers.',
    },
    {
        icon: BellRing,
        title: 'Expiry Alerts',
        text: 'Check the expiry panel — sample alerts show which batches need action in the next 30 days.',
    },
    {
        icon: Receipt,
        title: 'Sales & Receipts',
        text: 'Ring up a test sale, print a receipt, and see it appear in the daily report instantly.',
    },
    {
        icon: Boxes,
        title: 'Multi-Branch Sync',
        text: 'Switch between the 3 demo branches and compare stock levels and daily takings.',
    },
    {
        icon: Users,
        title: 'Roles & Access',
        text: 'Log out and log back in as a different role — the UI adapts to your permissions.',
    },
];

const DEMO_STATS = [
    { value: '2 hrs', label: 'Session length', icon: Clock },
    { value: '3', label: 'Branches preloaded', icon: Boxes },
    { value: '20+', label: 'Sample drugs', icon: Package },
    { value: '24h', label: 'Reset cycle', icon: RefreshCw },
];

const DEMO_FAQS = [
    {
        q: 'How long does the demo last?',
        a: 'Sessions run for 2 hours. After that, you can relaunch a fresh sandbox from this page — nothing you do in the demo affects real data.',
    },
    {
        q: 'Will my changes in the demo be saved?',
        a: 'Changes are saved for the duration of your session so you can test the full workflow. The sandbox resets every 24 hours to a clean state for the next visitor.',
    },
    {
        q: 'Do I need to create an account?',
        a: 'No. The demo is completely open — just pick a role, log in with the pre-filled credentials, and start exploring.',
    },
    {
        q: 'Can I test with my own drug list?',
        a: "The demo comes preloaded with sample data. To test with your real inventory, sign up for a free 14-day trial — we'll help you import your existing Excel or CSV.",
    },
];

/* ---------------------------------------------------------------
   PAGE
--------------------------------------------------------------- */
export default function Demo() {
    return (
        <>
            <NavHeader />
            <DemoHero />
            <DemoLogin />
           {/* <DemoStats />*/}
            <WhatYouCanExplore />
            <DemoFAQ />
            <DemoCTA />
            <Footer />
        </>
    );
}

/* ---------------------------------------------------------------
   HERO
--------------------------------------------------------------- */
function DemoHero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-teal-50 via-background to-slate-50 py-20">
            <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />
            <div className="container mx-auto px-4 relative max-w-3xl text-center">
        <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-primary mb-4">
          Live demo
        </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-5">
                    Explore PIMA before you sign up.
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                    A fully loaded sandbox with sample drugs, real receipts, and prebuilt
                    reports. Pick a role below — no account needed.
                </p>

                <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 mt-8 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-primary" /> No signup
          </span>
                    <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-primary" /> 2-hour sessions
          </span>
                    <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-primary" /> Resets daily
          </span>
                    <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-primary" /> Sample data only
          </span>
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   LOGIN
--------------------------------------------------------------- */
function DemoLogin() {
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const [selected, setSelected] = useState(params.get('role') || 'admin');
    const [showPw, setShowPw] = useState(false);
    const [copiedField, setCopiedField] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const active = DEMO_ACCOUNTS.find((a) => a.id === selected);

    const copy = async (label, val) => {
        try {
            await navigator.clipboard.writeText(val);
            setCopiedField(label);
            setTimeout(() => setCopiedField(null), 1500);
        } catch {}
    };

    const handleEnter = () => {
        setError('');
        setLoading(true);
        // TODO: replace with real demo auth (POST /api/demo/login)
        setTimeout(() => {
            setLoading(false);
            navigate(`/dashboard?demo=1&role=${active.id}`);
        }, 1200);
    };

    return (
        <section className="py-16 -mt-10 relative z-10">
            <div className="container mx-auto px-4 max-w-3xl">
                <Card className="p-8 sm:p-10 shadow-xl">
                    <div className="mb-6">
            <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-bold px-3 py-1.5 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Step 1 of 1 · Pick a role
            </span>
                        <h2 className="text-2xl font-extrabold tracking-tight mb-1.5">
                            Choose how you want to explore
                        </h2>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Each role has different permissions — switch roles to see how PIMA
                            adapts to cashiers, admins, and multi-branch managers.
                        </p>
                    </div>

                    {/* Role picker */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                        {DEMO_ACCOUNTS.map((acct) => {
                            const Icon = acct.icon;
                            const isSel = selected === acct.id;
                            return (
                                <button
                                    key={acct.id}
                                    type="button"
                                    onClick={() => { setSelected(acct.id); setError(''); }}
                                    className={`flex items-center gap-3 p-3.5 rounded-xl border-1.5 text-left transition-all duration-200 ${
                                        isSel
                                            ? 'border-primary shadow-sm ring-2 ring-primary/10 bg-background'
                                            : 'border-border bg-background hover:border-primary/40'
                                    }`}
                                    style={{ borderWidth: 1.5 }}
                                >
                                    <div className={`w-10 h-10 rounded-lg ${acct.color} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                                        <Icon className="w-5 h-5 text-white" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm font-bold tracking-tight">{acct.role}</div>
                                        <div className="text-[11px] font-mono text-muted-foreground truncate">
                                            @{acct.username}
                                        </div>
                                    </div>
                                    <div
                                        className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                                            isSel
                                                ? 'bg-primary text-primary-foreground'
                                                : 'border-2 border-muted-foreground/30'
                                        }`}
                                    >
                                        {isSel && <Check className="w-3 h-3" />}
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Credentials panel */}
                    <div className="bg-muted/50 border border-dashed rounded-xl p-4 mb-4">
                        <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <Lock className="w-3 h-3" />
                Credentials for <strong className="text-foreground">{active.role}</strong>
              </span>
                            <span className="text-[11px] text-muted-foreground italic">
                Auto-filled below
              </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <CredField
                                label="Username"
                                value={active.username}
                                copied={copiedField === 'user'}
                                onCopy={() => copy('user', active.username)}
                            />
                            <CredField
                                label="Password"
                                value={showPw ? active.password : '••••••••••••'}
                                copied={copiedField === 'pw'}
                                onCopy={() => copy('pw', active.password)}
                                extra={
                                    <button
                                        type="button"
                                        onClick={() => setShowPw((s) => !s)}
                                        className="p-1 rounded hover:bg-background text-muted-foreground transition-colors"
                                        aria-label={showPw ? 'Hide password' : 'Show password'}
                                    >
                                        {showPw ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                                    </button>
                                }
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="flex items-center gap-2 text-sm font-semibold text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5 mb-3">
                            <AlertCircle className="w-4 h-4" /> {error}
                        </div>
                    )}

                    <Button
                        type="button"
                        size="lg"
                        className="w-full"
                        onClick={handleEnter}
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Launching sandbox…
                            </>
                        ) : (
                            <>
                                <Play className="w-4 h-4 mr-2" /> Enter demo as {active.role}
                            </>
                        )}
                    </Button>

                    <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-5 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> 2-hour session
            </span>
                        <span className="inline-flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5" /> Resets every 24 hours
            </span>
                        <span className="inline-flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5" /> Works on any device
            </span>
                    </div>
                </Card>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   CREDENTIAL FIELD
--------------------------------------------------------------- */
function CredField({ label, value, onCopy, copied, extra }) {
    return (
        <div>
            <div className="text-[10.5px] uppercase tracking-wider font-bold text-muted-foreground mb-1.5">
                {label}
            </div>
            <div className="flex items-center gap-1 bg-background border rounded-md px-2.5 py-2">
                <code className="flex-1 text-xs font-mono text-foreground truncate">
                    {value}
                </code>
                {extra}
                <button
                    type="button"
                    onClick={onCopy}
                    className="p-1 rounded hover:bg-muted text-muted-foreground transition-colors"
                    aria-label={`Copy ${label}`}
                >
                    {copied ? <Check className="w-3.5 h-3.5 text-teal-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
            </div>
        </div>
    );
}

/* ---------------------------------------------------------------
   STATS BAND
--------------------------------------------------------------- */
function DemoStats() {
    return (
        <section className="py-16 bg-gradient-to-r from-teal-600 via-teal-500 to-teal-400">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {DEMO_STATS.map((s) => {
                        const Icon = s.icon;
                        return (
                            <Card key={s.label} className="p-5 bg-white/10 backdrop-blur border-white/20 text-white">
                                <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center mb-3">
                                    <Icon className="w-5 h-5 text-white" />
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
   WHAT YOU CAN EXPLORE
--------------------------------------------------------------- */
function WhatYouCanExplore() {
    return (
        <section className="py-16 bg-muted/40">
            <div className="container mx-auto px-4">
                <SectionHeading
                    eyebrow="Inside the sandbox"
                    title="What you can explore"
                    subtitle="Every feature is unlocked in the demo. Data resets after 24 hours, so feel free to break things."
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {EXPLORE_ITEMS.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Card
                                key={item.title}
                                className="p-6 group hover:shadow-lg hover:-translate-y-1 hover:border-primary/50 transition-all duration-300"
                            >
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                                    <Icon className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-lg font-bold mb-2 tracking-tight">{item.title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   FAQ
--------------------------------------------------------------- */
function DemoFAQ() {
    const [open, setOpen] = useState(0);
    return (
        <section className="py-16 bg-background">
            <div className="container mx-auto px-4 max-w-3xl">
                <SectionHeading
                    eyebrow="Demo questions"
                    title="Things to know before you dive in"
                    subtitle="Everything about sessions, resets, and what happens to your data."
                />

                <div className="space-y-3">
                    {DEMO_FAQS.map((f, i) => {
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
                                    <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                                        {f.a}
                                    </div>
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
   FINAL CTA
--------------------------------------------------------------- */
function DemoCTA() {
    return (
        <section className="py-16 pb-24">
            <div className="container mx-auto px-4">
                <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-teal-700 via-teal-600 to-teal-500 text-white p-8 sm:p-14">
                    <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-white/10 blur-2xl pointer-events-none" />
                    <div className="absolute -bottom-40 -left-20 w-80 h-80 rounded-full bg-amber-400/20 blur-2xl pointer-events-none" />

                    <div className="relative z-10 max-w-2xl mx-auto text-center">
            <span className="inline-flex items-center gap-1.5 bg-white/15 border border-white/25 text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
              <Zap className="w-3.5 h-3.5" /> Free 14-day trial · No card required
            </span>
                        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3 leading-tight">
                            Ready for the real thing?
                        </h2>
                        <p className="text-base leading-relaxed opacity-90 mb-7 max-w-lg mx-auto">
                            Import your own drugs, invite your staff, and see PIMA working
                            with your real numbers — all in under 24 hours.
                        </p>
                        <div className="flex flex-wrap gap-3 justify-center">
                            <Button asChild size="lg" className="bg-white text-teal-700 hover:bg-slate-50">
                                <Link to="/onboarding">
                                    Start free trial <ArrowRight className="w-4 h-4 ml-1" />
                                </Link>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                                className="border-white/50 text-white bg-transparent hover:bg-white/10 hover:text-white"
                            >
                                <Link to="/contact">
                                    <MessageCircle className="w-4 h-4 mr-2" /> Talk to sales
                                </Link>
                            </Button>
                        </div>

                        <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs opacity-85">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" /> Bank-grade security
              </span>
                            <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> Set up in a day
              </span>
                            <span className="inline-flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5" /> Works on any device
              </span>
                        </div>
                    </div>
                </Card>

                <div className="text-center mt-6">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary font-medium"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back to home
                    </Link>
                </div>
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