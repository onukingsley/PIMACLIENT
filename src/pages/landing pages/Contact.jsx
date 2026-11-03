import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Mail, Phone, MapPin, Clock, Send, CheckCircle2, Loader2,
    MessageCircle, Headphones, Building2, ArrowRight, AlertCircle,
    Twitter, Linkedin, Instagram, Facebook, ChevronDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import NavHeader from '../../components/common/NavHeader.jsx';
import Footer from '../../components/common/Footer.jsx';

/* ---------------------------------------------------------------
   DATA
--------------------------------------------------------------- */
const CONTACT_METHODS = [
    {
        icon: MessageCircle,
        title: 'WhatsApp support',
        subtitle: 'Fastest response · weekdays 8am–8pm',
        value: '+234 800 000 0000',
        href: 'https://wa.me/2348000000000',
        cta: 'Chat on WhatsApp',
        highlight: true,
    },
    {
        icon: Mail,
        title: 'Email us',
        subtitle: 'We reply within a few hours',
        value: 'hello@pima.ng',
        href: 'mailto:hello@pima.ng',
        cta: 'Send an email',
    },
    {
        icon: Headphones,
        title: 'Phone',
        subtitle: 'Mon–Fri, 9am–6pm WAT',
        value: '+234 800 000 0000',
        href: 'tel:+2348000000000',
        cta: 'Call us',
    },
];

const OFFICES = [
    { city: 'Lagos (HQ)', address: '14 Admiralty Way, Lekki Phase 1, Lagos', phone: '+234 800 000 0000' },
    { city: 'Enugu', address: '2 Ogui Road, Independence Layout, Enugu', phone: '+234 800 000 0001' },
    { city: 'Abuja', address: 'Plot 123, Ahmadu Bello Way, Wuse 2, Abuja', phone: '+234 800 000 0002' },
];

const TOPICS = [
    'General enquiry',
    'Sales & pricing',
    'Technical support',
    'Billing & subscription',
    'Partnership',
    'Press & media',
];

const FAQS = [
    {
        q: 'How quickly will I get a response?',
        a: 'WhatsApp messages are typically answered within 15 minutes during business hours. Emails within 2–4 hours on weekdays. Phone calls are answered live Monday–Friday, 9am–6pm WAT.',
    },
    {
        q: 'Do you offer on-site setup and training?',
        a: 'Yes — on-site onboarding and staff training are included with the Enterprise plan. For Starter and Growth, we provide guided video setup and a 30-minute onboarding call.',
    },
    {
        q: 'Can I book a live demo before signing up?',
        a: 'Absolutely. Use the form and select "Sales & pricing" — our team will reach out within 24 hours to schedule a 20-minute live walkthrough tailored to your pharmacy.',
    },
];

const SOCIALS = [
    { icon: Twitter, href: 'https://twitter.com/pima', label: 'Twitter' },
    { icon: Linkedin, href: 'https://linkedin.com/company/pima', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://instagram.com/pima', label: 'Instagram' },
    { icon: Facebook, href: 'https://facebook.com/pima', label: 'Facebook' },
];

/* ---------------------------------------------------------------
   PAGE
--------------------------------------------------------------- */
export default function Contact() {
    return (
        <>
            <NavHeader />
            <ContactHero />
            <ContactMethods />
            <MainSection />
            <OfficeSection />
            <ContactFAQs />
            <Footer />
        </>
    );
}

/* ---------------------------------------------------------------
   HERO
--------------------------------------------------------------- */
function ContactHero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-b from-teal-50 via-background to-muted/30 py-20">
            <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />
            <div className="container mx-auto px-4 relative text-center max-w-3xl">
        <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-primary mb-3">
          Contact us
        </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-4">
                    Talk to a human. We're here.
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                    Whether you're running a single shop or 40 branches, our team
                    can help you get the most out of PIMA.
                </p>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   CONTACT METHODS — mirrors dashboard StatCard / feature grid
--------------------------------------------------------------- */
function ContactMethods() {
    return (
        <section className="pb-12 -mt-4">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {CONTACT_METHODS.map((m) => {
                        const Icon = m.icon;
                        return (
                            <a
                                key={m.title}
                                href={m.href}
                                target={m.href.startsWith('http') ? '_blank' : undefined}
                                rel="noreferrer"
                                className={`group block no-underline text-inherit ${
                                    m.highlight ? 'md:-translate-y-1' : ''
                                }`}
                            >
                                <Card
                                    className={`p-6 h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/50 ${
                                        m.highlight ? 'bg-gradient-to-br from-teal-50/80 to-background border-teal-100' : ''
                                    }`}
                                >
                                    <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3.5">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <h3 className="text-base font-bold tracking-tight mb-1">{m.title}</h3>
                                    <p className="text-xs text-muted-foreground mb-3.5 leading-relaxed">{m.subtitle}</p>
                                    <div className="text-sm font-bold text-foreground mb-3.5">{m.value}</div>
                                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-primary group-hover:gap-2 transition-all">
                    {m.cta} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                                </Card>
                            </a>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   MAIN (form + info)
--------------------------------------------------------------- */
function MainSection() {
    const [form, setForm] = useState({
        name: '', email: '', phone: '', pharmacy: '', topic: TOPICS[0], message: '',
    });
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [sent, setSent] = useState(false);

    const update = (k, v) => {
        setForm((f) => ({ ...f, [k]: v }));
        if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const err = {};
        if (!form.name.trim()) err.name = 'Name is required';
        if (!form.email.trim()) err.email = 'Email is required';
        else if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Enter a valid email';
        if (!form.message.trim()) err.message = 'Please tell us how we can help';
        if (form.message.trim().length > 0 && form.message.trim().length < 10)
            err.message = 'Please add a bit more detail (min 10 characters)';
        setErrors(err);
        if (Object.keys(err).length) return;

        setSubmitting(true);
        // TODO: replace with API call
        setTimeout(() => {
            setSubmitting(false);
            setSent(true);
        }, 1200);
    };

    return (
        <section className="py-16 bg-muted/40">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-8 items-start">
                    {/* Left: form */}
                    <Card className="p-7 sm:p-8 shadow-sm">
                        {sent ? (
                            <div className="text-center py-10">
                                <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                                    <CheckCircle2 className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-extrabold tracking-tight mb-2">Message sent!</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-md mx-auto">
                                    Thanks, {form.name.split(' ')[0] || 'friend'}. We've received your
                                    message and will reply to <strong className="text-foreground">{form.email}</strong> within a few hours.
                                </p>
                                <Button
                                    variant="outline"
                                    onClick={() => {
                                        setSent(false);
                                        setForm({ name: '', email: '', phone: '', pharmacy: '', topic: TOPICS[0], message: '' });
                                    }}
                                >
                                    Send another message
                                </Button>
                            </div>
                        ) : (
                            <>
                                <div className="mb-6">
                                    <h2 className="text-xl font-extrabold tracking-tight mb-1.5">Send us a message</h2>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        Fill this in and our team will get back to you. Fields marked{' '}
                                        <span className="text-red-500">*</span> are required.
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} noValidate>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <Field label="Full name" required error={errors.name}>
                                            <input
                                                value={form.name}
                                                onChange={(e) => update('name', e.target.value)}
                                                placeholder="Your name"
                                            />
                                        </Field>

                                        <Field label="Email" required error={errors.email}>
                                            <input
                                                type="email"
                                                value={form.email}
                                                onChange={(e) => update('email', e.target.value)}
                                                placeholder="you@pharmacy.com"
                                            />
                                        </Field>

                                        <Field label="Phone (optional)">
                                            <input
                                                value={form.phone}
                                                onChange={(e) => update('phone', e.target.value)}
                                                placeholder="+234 800 000 0000"
                                            />
                                        </Field>

                                        <Field label="Pharmacy name (optional)">
                                            <input
                                                value={form.pharmacy}
                                                onChange={(e) => update('pharmacy', e.target.value)}
                                                placeholder="e.g. GreenCross Pharmacy"
                                            />
                                        </Field>

                                        <div className="sm:col-span-2">
                                            <label className="block text-xs font-bold text-foreground mb-2">Topic</label>
                                            <div className="rounded-lg bg-background border-2 border-input focus-within:border-primary focus-within:shadow-[0_0_0_4px_rgba(13,148,136,0.10)] transition-all">
                                                <select
                                                    value={form.topic}
                                                    onChange={(e) => update('topic', e.target.value)}
                                                    className="w-full bg-transparent border-none outline-none px-3.5 py-3 text-sm rounded-lg appearance-none cursor-pointer"
                                                >
                                                    {TOPICS.map((t) => <option key={t} value={t}>{t}</option>)}
                                                </select>
                                            </div>
                                        </div>

                                        <Field label="Message" required error={errors.message} full>
                      <textarea
                          rows={5}
                          value={form.message}
                          onChange={(e) => update('message', e.target.value)}
                          placeholder="Tell us a little about what you need…"
                      />
                                        </Field>
                                    </div>

                                    <Button
                                        type="submit"
                                        size="lg"
                                        className="w-full mt-5"
                                        disabled={submitting}
                                    >
                                        {submitting ? (
                                            <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending…</>
                                        ) : (
                                            <>Send message <Send className="w-4 h-4 ml-1" /></>
                                        )}
                                    </Button>
                                </form>
                            </>
                        )}
                    </Card>

                    {/* Right: info card */}
                    <Card className="p-7 shadow-sm">
                        <h3 className="text-lg font-extrabold tracking-tight mb-1.5">Other ways to reach us</h3>
                        <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                            Prefer a direct line? Use any of these — we're quick to respond.
                        </p>

                        <ul className="space-y-4">
                            {[
                                { icon: MapPin, label: 'Head office', value: '14 Admiralty Way, Lekki Phase 1, Lagos' },
                                { icon: Phone, label: 'Phone', value: '+234 800 000 0000' },
                                { icon: Mail, label: 'Email', value: 'hello@pima.ng' },
                                { icon: Clock, label: 'Business hours', value: 'Mon–Fri, 9am–6pm WAT' },
                            ].map(({ icon: Icon, label, value }) => (
                                <li key={label} className="flex gap-3 items-start">
                                    <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                                        <Icon className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <div className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground mb-0.5">
                                            {label}
                                        </div>
                                        <div className="text-sm font-semibold text-foreground leading-snug">{value}</div>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        <div className="h-px bg-border my-5" />

                        <div className="flex items-center justify-between gap-3">
                            <span className="text-xs font-bold text-muted-foreground">Follow us</span>
                            <div className="flex gap-2">
                                {SOCIALS.map(({ icon: Icon, href, label }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={label}
                                        className="w-8 h-8 rounded-lg bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary flex items-center justify-center transition-colors"
                                    >
                                        <Icon className="w-4 h-4" />
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="mt-5 p-3.5 rounded-lg bg-primary/5 text-primary text-xs font-semibold flex items-center gap-2 leading-snug">
                            <Building2 className="w-4 h-4 flex-shrink-0" />
                            <span>Looking for enterprise? <Link to="/pricing" className="underline font-bold hover:text-primary/80">See our plans</Link></span>
                        </div>
                    </Card>
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   FIELD — matches dashboard input focus ring convention
--------------------------------------------------------------- */
function Field({ label, required, error, full, children }) {
    return (
        <div className={full ? 'sm:col-span-2' : ''}>
            <label className="block text-xs font-bold text-foreground mb-2">
                {label}
                {required && <span className="text-red-500 ml-0.5">*</span>}
            </label>
            <div
                className={`rounded-lg bg-background border-2 transition-all focus-within:border-primary focus-within:shadow-[0_0_0_4px_rgba(13,148,136,0.10)] ${
                    error ? 'border-red-500' : 'border-input'
                }`}
            >
                {React.cloneElement(children, {
                    className:
                        'w-full bg-transparent border-none outline-none px-3.5 py-3 text-sm rounded-lg resize-vertical ' +
                        (children.props.className || ''),
                })}
            </div>
            {error && (
                <div className="flex items-center gap-1 text-xs font-semibold text-red-500 mt-1.5">
                    <AlertCircle className="w-3 h-3" /> {error}
                </div>
            )}
        </div>
    );
}

/* ---------------------------------------------------------------
   OFFICES — mirrors dashboard office/team card grid
--------------------------------------------------------------- */
function OfficeSection() {
    return (
        <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
                <SectionHeading
                    eyebrow="Our offices"
                    title="Come say hello"
                    subtitle="We have teams across Nigeria. Drop by during business hours — or call ahead."
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {OFFICES.map((o) => (
                        <Card
                            key={o.city}
                            className="p-6 hover:shadow-lg hover:-translate-y-1 hover:border-primary/50 transition-all duration-300"
                        >
                            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-3.5">
                                <Building2 className="w-4.5 h-4.5" />
                            </div>
                            <h3 className="text-base font-bold tracking-tight mb-1.5">{o.city}</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed mb-3.5">{o.address}</p>
                            <a
                                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                                href={`tel:${o.phone.replace(/\s/g, '')}`}
                            >
                                <Phone className="w-3 h-3" /> {o.phone}
                            </a>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   FAQs — mirrors dashboard collapsible card pattern
--------------------------------------------------------------- */
function ContactFAQs() {
    const [open, setOpen] = useState(0);
    return (
        <section className="py-16 bg-muted/40">
            <div className="container mx-auto px-4 max-w-3xl">
                <SectionHeading
                    eyebrow="FAQs"
                    title="Quick answers"
                    subtitle="Before you reach out, here are the things people ask most."
                />

                <div className="space-y-3">
                    {FAQS.map((f, i) => {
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

                <p className="text-center text-sm text-muted-foreground mt-6">
                    Still stuck?{' '}
                    <a href="mailto:hello@pima.ng" className="text-primary font-bold hover:underline">
                        Email us
                    </a>{' '}
                    and we'll sort it out.
                </p>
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