import { Link } from 'react-router-dom';
import {
    Heart, ShieldCheck, Users, TrendingUp, Sparkles, MapPin,
    Award, ArrowRight, CheckCircle2, Building2, Stethoscope,
    Leaf, Quote, Target,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import NavHeader from '../../components/common/NavHeader.jsx';

/* ---------------------------------------------------------------
   DATA
--------------------------------------------------------------- */
const MILESTONES = [
    { year: '2022', title: 'The idea', text: 'A pharmacist in Enugu lost ₦480,000 to expired stock in one quarter. PIMA was born that week.' },
    { year: '2023', title: 'First 100 pharmacies', text: 'We onboarded 100 pharmacies across Enugu, Kano, and Lagos — all by word of mouth.' },
    { year: '2024', title: 'Series A & expansion', text: 'Raised funding to expand across all 36 states. Launched multi-branch sync and analytics.' },
    { year: '2025', title: '1,000+ pharmacies', text: 'Over 1,000 pharmacies now trust PIMA to track over 2 million drugs daily.' },
];

const VALUES = [
    {
        icon: Heart,
        title: 'Pharmacists first',
        text: 'Every feature is designed with practicing pharmacists. We sit in their shops, watch them work, and build what actually saves them time.',
    },
    {
        icon: ShieldCheck,
        title: 'Trust by default',
        text: 'Your inventory data is encrypted end-to-end. We never sell data, and we never share it without your explicit consent.',
    },
    {
        icon: TrendingUp,
        title: 'Real profits, not guesswork',
        text: 'We believe every pharmacy owner deserves to know their true profit — not estimates scribbled on paper.',
    },
    {
        icon: Sparkles,
        title: 'Simple beats clever',
        text: "A feature a busy pharmacist can't use in 10 seconds is a feature that doesn't exist. We ship clarity, not clutter.",
    },
];

const TEAM = [
    { name: 'Dr. Chioma Okonkwo', role: 'Co-founder & CEO', bio: 'Pharmacist, 12 years in retail pharmacy. Former head of operations at a 40-branch chain.', initials: 'CO', color: 'bg-teal-500' },
    { name: 'Emeka Adeyemi', role: 'Co-founder & CTO', bio: 'Ex-Paystack engineer. Built payment infrastructure used by 50,000+ merchants.', initials: 'EA', color: 'bg-violet-500' },
    { name: 'Fatima Bello', role: 'Head of Product', bio: 'Led product at a health-tech startup serving 200k patients. Obsessed with pharmacy workflows.', initials: 'FB', color: 'bg-pink-500' },
    { name: 'Tunde Olatunji', role: 'Head of Customer Success', bio: 'Onboarded 800+ pharmacies. Knows every PCN regulation by heart.', initials: 'TO', color: 'bg-orange-500' },
];

const STATS = [
    { value: '1,000+', label: 'Pharmacies onboarded', icon: Building2 },
    { value: '2M+', label: 'Drugs tracked daily', icon: Stethoscope },
    { value: '36', label: 'States covered', icon: MapPin },
    { value: '₦4.2B', label: 'Inventory value managed', icon: TrendingUp },
];

/* ---------------------------------------------------------------
   PAGE
--------------------------------------------------------------- */
export default function About() {
    return (
        <>
            <NavHeader />
            <AboutHero />
            <OurStory />
            <StatsStrip />
            <ValuesSection />
            <Timeline />
            <TeamSection />
            <AboutCTA />
        </>
    );
}

/* ---------------------------------------------------------------
   HERO
--------------------------------------------------------------- */
function AboutHero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-b from-teal-50 via-background to-muted/30 py-20">
            <div className="absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />
            <div className="container mx-auto px-4 relative text-center max-w-3xl">
        <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-primary mb-3">
          About PIMA
        </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-4">
                    We're building the operating system for African pharmacies.
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                    PIMA exists because pharmacists deserve better than spreadsheets,
                    paper ledgers, and the constant anxiety of expiry losses.
                </p>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   OUR STORY — mirrors dashboard card + muted-quote patterns
--------------------------------------------------------------- */
function OurStory() {
    return (
        <section className="py-16 bg-background">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-bold px-3 py-1.5 rounded-full mb-3">
            <Leaf className="w-3 h-3" /> Our story
          </span>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                        From one pharmacy to a movement.
                    </h2>
                </div>

                <div className="flex flex-col gap-8">
                    <Card className="p-7 sm:p-8 bg-gradient-to-br from-teal-50/80 to-background border-teal-100">
                        <Quote className="w-6 h-6 text-primary" />
                        <p className="text-base sm:text-lg font-medium leading-relaxed text-foreground mt-3 mb-4 tracking-tight">
                            "I remember sitting in my shop at 11pm, manually counting drugs
                            that were expiring — and realizing I had already lost money that
                            no one told me about. That night I called my co-founder."
                        </p>
                        <span className="text-sm font-bold text-primary">— Dr. Chioma Okonkwo, Co-founder</span>
                    </Card>

                    <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
                        <p>
                            PIMA (Pharmacy Inventory Management Application) started in 2022
                            with a simple observation:{' '}
                            <strong className="text-foreground font-bold">
                                pharmacies don't fail because they lack customers. They fail because they can't see their business clearly.
                            </strong>
                        </p>
                        <p>
                            Stock sits in the back room and expires before anyone notices.
                            Profits disappear into untracked expenses. Staff sell on credit
                            without a record. Multi-branch owners travel between locations
                            just to count inventory by hand.
                        </p>
                        <p>
                            We're changing that. Today, over 1,000 pharmacies across Nigeria
                            use PIMA to see their true inventory, catch expiries before they
                            cost money, and understand their real profit — in real time, from
                            any device.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   STATS — mirrors dashboard StatsBand gradient + StatCard pattern
--------------------------------------------------------------- */
function StatsStrip() {
    return (
        <section className="py-14 bg-gradient-to-r from-teal-600 via-teal-500 to-teal-400 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(255,255,255,0.12),transparent_60%)] pointer-events-none" />
            <div className="container mx-auto px-4 relative">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
                    {STATS.map((s) => {
                        const Icon = s.icon;
                        return (
                            <div key={s.label} className="text-white">
                                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center mx-auto mb-3.5">
                                    <Icon className="w-5 h-5" />
                                </div>
                                <div className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-none mb-1.5">
                                    {s.value}
                                </div>
                                <div className="text-xs sm:text-sm opacity-85 font-medium">{s.label}</div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   VALUES — mirrors dashboard "My Patients" feature grid
--------------------------------------------------------------- */
function ValuesSection() {
    return (
        <section className="py-16 bg-muted/40">
            <div className="container mx-auto px-4">
                <SectionHeading
                    eyebrow="What we believe"
                    title="Principles we don't compromise on."
                    subtitle="These four values shape every product decision, every hire, and every conversation with a pharmacy owner."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
                    {VALUES.map((v) => {
                        const Icon = v.icon;
                        return (
                            <Card
                                key={v.title}
                                className="p-6 hover:shadow-lg hover:-translate-y-1 hover:border-primary/50 transition-all duration-300"
                            >
                                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                                    <Icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold tracking-tight mb-2">{v.title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">{v.text}</p>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   TIMELINE — mirrors dashboard step cards + numbered markers
--------------------------------------------------------------- */
function Timeline() {
    return (
        <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
                <SectionHeading
                    eyebrow="Our journey"
                    title="From a single shop to 1,000 pharmacies."
                />

                <div className="max-w-2xl mx-auto flex flex-col">
                    {MILESTONES.map((m, i) => (
                        <div key={m.year} className="flex gap-5">
                            <div className="flex flex-col items-center flex-shrink-0">
                                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-extrabold shadow-[0_0_0_5px_rgba(13,148,136,0.12)] flex-shrink-0">
                                    {i + 1}
                                </div>
                                {i < MILESTONES.length - 1 && (
                                    <div className="w-0.5 flex-1 min-h-[40px] bg-gradient-to-b from-teal-200 to-border my-2" />
                                )}
                            </div>
                            <div className={`${i === MILESTONES.length - 1 ? 'pb-0' : 'pb-8'}`}>
                                <div className="text-xs font-extrabold text-primary tracking-wide mb-1">
                                    {m.year}
                                </div>
                                <h3 className="text-lg font-bold tracking-tight mb-1.5">{m.title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">{m.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   TEAM — mirrors dashboard StatCard / testimonial avatar pattern
--------------------------------------------------------------- */
function TeamSection() {
    return (
        <section className="py-16 bg-muted/40">
            <div className="container mx-auto px-4">
                <SectionHeading
                    eyebrow="The team"
                    title="Pharmacists, engineers, and operators."
                    subtitle="A small, focused team distributed across Lagos, Enugu, and remote."
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {TEAM.map((t) => (
                        <Card
                            key={t.name}
                            className="p-6 text-center hover:shadow-lg hover:-translate-y-1 hover:border-primary/50 transition-all duration-300"
                        >
                            <div
                                className={`w-16 h-16 rounded-full ${t.color} text-white flex items-center justify-center text-xl font-extrabold mx-auto mb-3.5 tracking-tight shadow-md`}
                            >
                                {t.initials}
                            </div>
                            <h3 className="text-base font-bold tracking-tight mb-1">{t.name}</h3>
                            <div className="text-xs font-bold text-primary mb-2.5">{t.role}</div>
                            <p className="text-xs text-muted-foreground leading-relaxed">{t.bio}</p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   CTA — mirrors dashboard gradient CTA / highlighted card
--------------------------------------------------------------- */
function AboutCTA() {
    return (
        <section className="py-16 pb-24 bg-background">
            <div className="container mx-auto px-4 max-w-3xl">
                <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-teal-700 via-teal-600 to-teal-500 text-white p-10 sm:p-14 text-center">
                    <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-white/10 blur-2xl pointer-events-none" />
                    <div className="absolute -bottom-40 -left-20 w-80 h-80 rounded-full bg-amber-400/20 blur-2xl pointer-events-none" />

                    <div className="relative z-10">
                        <div className="w-14 h-14 rounded-full bg-white/15 border border-white/25 flex items-center justify-center mx-auto mb-5">
                            <Award className="w-6 h-6 text-white" />
                        </div>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight mb-3 leading-tight">
                            Join 1,000+ pharmacies running on PIMA.
                        </h2>
                        <p className="text-base opacity-90 leading-relaxed mb-7 max-w-lg mx-auto">
                            Start free. Upgrade when you're ready. No credit card required.
                        </p>
                        <div className="flex flex-wrap gap-3 justify-center">
                            <Button asChild size="lg" className="bg-white text-teal-700 hover:bg-slate-50">
                                <Link to="/onboarding">
                                    Get started <ArrowRight className="w-4 h-4 ml-1" />
                                </Link>
                            </Button>
                            <Button
                                asChild
                                variant="outline"
                                size="lg"
                                className="border-white/50 text-white bg-transparent hover:bg-white/10 hover:text-white"
                            >
                                <Link to="/contact">Talk to sales</Link>
                            </Button>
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
        <div className="text-center max-w-2xl mx-auto mb-10">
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