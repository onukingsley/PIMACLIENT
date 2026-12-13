import React, { useState, useEffect, useRef } from 'react';
import {Link, useSearchParams} from 'react-router-dom';
import {
    Search, CheckCircle2, Clock, X, Loader2, Building2, Crown, Zap,
    Shield, ArrowRight, Download, CreditCard, FileText, BadgeCheck,
    HelpCircle, Sparkles, TrendingUp, ChevronDown, SearchIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Footer from '../../components/common/Footer.jsx';
import NavHeader from '../../components/common/NavHeader.jsx';
import axios from "axios";
import axiosClient from "../../service/axiosClient.js";

/* ---------------------------------------------------------------
   MOCK DATA (replace with API calls)
--------------------------------------------------------------- */
const MOCK_PHARMACIES = [
    { id: 'PH-001', name: 'GreenCross Pharmacy — Enugu', email: 'greencross@example.com', branch: 'Main', status: 'active' },
    { id: 'PH-002', name: 'HealthPlus Pharmacy — Kano', email: 'healthplus.kano@example.com', branch: 'Kano Central', status: 'active' },
    { id: 'PH-003', name: 'MedPlus Group — Lekki', email: 'medplus.lekki@example.com', branch: 'Lekki Phase 1', status: 'expiring' },
    { id: 'PH-004', name: 'CarePoint Pharmacy — Abuja', email: 'carepoint@example.com', branch: 'Wuse 2', status: 'expired' },
    { id: 'PH-005', name: 'Wellness Mart — Port Harcourt', email: 'wellness.ph@example.com', branch: 'GRA', status: 'active' },
];

const MOCK_CURRENT_SUB = {
    pharmacyName: 'GreenCross Pharmacy — Enugu',
    plan: 'Growth',
    billingCycle: 'monthly',
    price: '₦9,500',
    renewalDate: '2025-02-14',
    daysLeft: 23,
    seatsUsed: 4,
    seatsTotal: 5,
    branchesUsed: 2,
    branchesTotal: 3,
    drugsTracked: 812,
    status: 'active',
};

const PLANS = [
    {
        id: 'starter', name: 'Starter', icon: Zap,
        tagline: 'For single-branch pharmacies getting started.',
        monthly: 4500, yearly: 45000,
        features: ['1 branch', 'Up to 1,000 drugs', 'Sales & receipts', 'Expiry alerts', 'Profit overview', 'Email support'],
        cta: 'Renew Starter',
    },
    {
        id: 'growth', name: 'Growth', icon: Crown,
        tagline: 'For growing pharmacies that need analytics.',
        monthly: 9500, yearly: 95000,
        features: ['Up to 3 branches', 'Unlimited drugs', 'Profit & expense analytics', 'Staff roles & audit trail', 'Multi-branch sync', 'Priority WhatsApp support', 'Custom reports export'],
        popular: true, cta: 'Renew Growth',
    },
    {
        id: 'enterprise', name: 'Enterprise', icon: Shield,
        tagline: 'For pharmacy groups and chains.',
        monthly: null, yearly: null,
        features: ['Unlimited branches', 'Advanced analytics & exports', 'Dedicated account manager', 'On-site staff training', 'Custom integrations', 'SLA & priority escalation', 'Quarterly business reviews'],
        cta: 'Contact Sales', isCustom: true,
    },
];

const BILLING_FAQS = [
    { q: 'How does renewal work?', a: 'Your subscription auto-renews on the renewal date using your saved card. You can turn off auto-renew anytime from your account settings — you keep access until the end of the current cycle.' },
    { q: 'Can I switch plans mid-cycle?', a: 'Yes. Upgrades take effect immediately with prorated billing; downgrades take effect on your next renewal date.' },
    { q: 'What payment methods do you accept?', a: 'We accept all major Nigerian debit/credit cards, bank transfers, and USSD via Paystack. Invoices are available for Enterprise plans.' },
    { q: 'What happens if my subscription expires?', a: 'Your data is kept safe for 90 days. During that period you can renew and pick up exactly where you left off. After 90 days, archived accounts are permanently deleted.' },
];

/* ---------------------------------------------------------------
   PAGE
--------------------------------------------------------------- */
export default function Subscription() {
    const [query, setQuery] = useState('');
    const [selectedPharmacy, setSelectedPharmacy] = useState(null);
    const [billingCycle, setBillingCycle] = useState('monthly');
    const [searchParams] = useSearchParams();
    const [plan, setPlan] = useState([]);
    const [selectedPlan, setSelectedPlan] = useState(null);

    useEffect(()=>{
        axiosClient('/getPlan')
            .then(({data})=>{
                setPlan(data.data.plan)
                console.log(data.data.plan)
            })
    },[])

    useEffect(()=>{
       if (searchParams && searchParams.get('message') == 'success'){

           axiosClient.get(`/getPharmacy?detail=${searchParams.get('pharmacy_regID')}`)
               .then(({data})=>{
                   console.log(data.data.pharmacy)
                   setSelectedPharmacy(data.data.pharmacy[0])
                   if (plan){
                       const currentPlan = plan.find(item=>item.id == searchParams.get('plan_id'))
                       setSelectedPlan(currentPlan)
                       console.log(currentPlan)
                   }


               }).catch(e=>console.log(e))
       }else  if (searchParams && searchParams.get('message')== 'failed') {
           alert('transaction failed')
       }
    },[searchParams,plan])

    const handleSubmit = ()=>{
        if (selectedPharmacy == null){
            alert('please select a pharmacy')
        }
        if (!selectedPlan){
            alert('please select a plan')
        }

        const payload = {
            'pharmacy_id' : selectedPharmacy.id,
            'plan_id' : selectedPlan.id,
        }

        axiosClient.post('/initializeSubscriptionPayment',payload)
            .then(({data})=>{
                console.log(data.data.authorization_url)
                window.location.href = data.data.authorization_url
            })
    }

    return (
        <>
            <NavHeader />
            <SubscriptionHero />

            <section className="pb-6">
                <div className="container mx-auto px-4 max-w-3xl">
                    <PharmacySearch
                        query={query}
                        setQuery={setQuery}
                        selected={selectedPharmacy}
                        onSelect={setSelectedPharmacy}

                    />
                    {selectedPharmacy && <CurrentSubscriptionCard pharmacy={selectedPharmacy}  />}
                </div>
            </section>

            <section className="py-16 bg-muted/40">
                <div className="container mx-auto px-4">
                    <SectionHeading
                        eyebrow="Plans & pricing"
                        title={selectedPharmacy ? 'Renew or upgrade your plan' : 'Choose a plan that fits your pharmacy'}
                        subtitle="Every plan includes unlimited sales, offline mode, and free data migration from your old system."
                    />

                    <BillingToggle value={billingCycle} onChange={setBillingCycle} />

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch mt-10">
                        {billingCycle == 'monthly' ?
                            <>
                                {plan?.filter((item)=>item.period =='monthly').map((plan) =>{
                                    return  (
                                        <PlanCard
                                            key={plan.id}
                                            plan={plan}
                                            setSelectedPlan = {setSelectedPlan}
                                            selectedPlan={selectedPlan}
                                            billingCycle={billingCycle}
                                            selectedPharmacy={selectedPharmacy}
                                            isCurrent={selectedPharmacy?.plan?.id === plan.id}
                                        />
                                    )
                                })}
                            </>
                            : billingCycle == 'quarterly' ?
                            <>
                                {plan?.filter((item)=>item.period =='quarterly').map((plan) =>{
                                    return  (
                                        <PlanCard
                                            key={plan.id}
                                            plan={plan}
                                            billingCycle={billingCycle}
                                            setSelectedPlan = {setSelectedPlan}
                                            selectedPlan={selectedPlan}
                                            selectedPharmacy={selectedPharmacy}
                                            isCurrent={selectedPharmacy?.plan?.id === plan.id}
                                        />
                                    )
                                })}
                            </> : billingCycle == 'half' ?
                                <>
                                    {plan?.filter((item)=>item.period =='half').map((plan) =>{
                                        return  (
                                            <PlanCard
                                                key={plan.id}
                                                plan={plan}
                                                billingCycle={billingCycle}
                                                setSelectedPlan = {setSelectedPlan}
                                                selectedPlan={selectedPlan}
                                                selectedPharmacy={selectedPharmacy}
                                                isCurrent={selectedPharmacy?.plan?.id === plan.id}
                                            />
                                        )
                                    })}
                                </>:
                                    <>
                                        {plan?.filter((item)=>item.period =='yearly').map((plan) =>{
                                            return  (
                                                <PlanCard
                                                    key={plan.id}
                                                    plan={plan}
                                                    billingCycle={billingCycle}
                                                    setSelectedPlan = {setSelectedPlan}
                                                    selectedPlan={selectedPlan}
                                                    selectedPharmacy={selectedPharmacy}
                                                    isCurrent={selectedPharmacy?.plan?.id === plan.id}
                                                />
                                            )
                                        })}
                                    </>

                        }

                        {/* {plan?.map((plan) => (
                            <PlanCard
                                key={plan.id}
                                plan={plan}
                                billingCycle={billingCycle}
                                selectedPharmacy={selectedPharmacy}
                                isCurrent={selectedPharmacy?.plan?.id === plan.id}
                            />
                        ))}*/}
                    </div>

                    <div className="flex items-center justify-center gap-2 mt-8 text-sm text-muted-foreground">
                        <BadgeCheck className="w-4 h-4 text-primary" />
                        <span>All prices in Nigerian naira. VAT included. Cancel anytime.</span>
                    </div>
                    <div className={'w-full flex justify-end'}>
                        <Button  size="lg" onClick={()=>{handleSubmit()}} >
                            Continue <ArrowRight className="w-4 h-4 ml-1" />
                        </Button>
                    </div>

                </div>

            </section>

            <BillingFAQ />
            <Footer />
        </>
    );
}

/* ---------------------------------------------------------------
   HERO
--------------------------------------------------------------- */
function SubscriptionHero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-b from-teal-50 via-background to-muted/30 py-20">
            <div className="absolute -top-40 -right-40 w-[480px] h-[480px] rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />
            <div className="container mx-auto px-4 relative text-center max-w-3xl">
        <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-primary mb-3">
          Manage subscription
        </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-4">
                    Renew, upgrade, or switch your plan.
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                    Find your pharmacy to see your current plan, then pick a new one.
                    Upgrades apply instantly — downgrades start on your next renewal.
                </p>
            </div>
        </section>
    );
}

/* ---------------------------------------------------------------
   PHARMACY SEARCH — mirrors dashboard search/filter input pattern
--------------------------------------------------------------- */
function PharmacySearch({ query, setQuery, selected, onSelect }) {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const wrapRef = useRef(null);

    /*useEffect(() => {
        if (!query.trim()) { setResults([]); return; }
        setLoading(true);
        const t = setTimeout(() => {
            const q = query.toLowerCase();
            const filtered = MOCK_PHARMACIES.filter(
                (p) => p.name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q)
            );
            setResults(filtered);
            setLoading(false);
            setOpen(true);
        }, 300);
        return () => clearTimeout(t);
    }, [query]);*/

    useEffect(() => {
        function onDocClick(e) {
            if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
        }
        document.addEventListener('mousedown', onDocClick);
        return () => document.removeEventListener('mousedown', onDocClick);
    }, []);

    const getPharmacy = (details)=>{
        axiosClient.get(`/getPharmacy?detail=${details}`)
            .then(({data})=>{
                console.log(data.data.pharmacy)
                setResults(data.data.pharmacy)
                setOpen(true)
            }).catch(e=>console.log(e))
    }

    const handleSelect = (pharmacy) => {
        onSelect(pharmacy);
        setQuery(pharmacy.name);
        setOpen(false);
    };

    const handleClear = () => {
        setQuery('');
        onSelect(null);
        setResults([]);
    };

    return (
        <div className="relative" ref={wrapRef}>
            <label className="block text-xs font-bold text-foreground mb-2.5">
                Find your pharmacy
            </label>

            <div className="flex bg-background border-2 rounded-xl shadow-sm focus-within:border-primary focus-within:shadow-[0_0_0_4px_rgba(13,148,136,0.12)] transition-all">
{/*
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-muted-foreground pointer-events-none" />
*/}
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => query && setOpen(true)}
                    placeholder="Search by pharmacy name or registered email…"
                    className="w-full bg-transparent border-none outline-none px-12 py-4 text-base rounded-xl"
                />
                {loading && (
                    <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-primary animate-spin" />
                )}
               <div className="flex space-x-5 w-8 ">

                   <button
                       onClick={()=>{getPharmacy(query)}}
                       aria-label="get"
                   >
                       <SearchIcon className="w-4 h-4" />
                   </button>
               </div>
                {!loading && query && (
                <button
                    onClick={handleClear}
                    aria-label="Clear"
                >
                    <X className="w-4 h-4" />
                </button>
            )}
            </div>

            {open && results.length > 0 && (
                <Card className="absolute top-full left-0 right-0 mt-2 z-30 overflow-hidden max-h-[380px] overflow-y-auto shadow-xl">
                    {results.map((p) => (
                        <button
                            key={p.id}
                            className="w-full flex items-center gap-3 px-4 py-3.5 bg-transparent border-b border-border last:border-b-0 hover:bg-primary/5 transition-colors text-left"
                            onClick={() => handleSelect(p)}
                        >
                            <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                                <Building2 className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-sm font-bold truncate">{p.pharmacy_name}</div>
                                <div className="text-xs text-muted-foreground truncate">
                                    {p.email} · {p.reg_ID}
                                </div>
                            </div>
                            <StatusPill status={p.status} />
                        </button>
                    ))}
                </Card>
            )}

            {open && query && results.length === 0 && !loading && (
                <Card className="absolute top-full left-0 right-0 mt-2 z-30 p-6 text-center shadow-xl">
                    <p className="text-sm text-muted-foreground">
                        No pharmacy found for "<strong>{query}</strong>".
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                        Check the spelling or{' '}
                        <Link to="/contact" className="text-primary font-semibold hover:underline">
                            contact support
                        </Link>.
                    </p>
                </Card>
            )}
        </div>
    );
}

/* ---------------------------------------------------------------
   STATUS PILL — mirrors dashboard StatusBadge
--------------------------------------------------------------- */
function StatusPill({ status }) {
    const config = {
        active:   { bg: 'bg-emerald-100', color: 'text-emerald-700', label: 'Active' },
        expiring: { bg: 'bg-amber-100',   color: 'text-amber-700',   label: 'Expiring soon' },
        expired:  { bg: 'bg-red-100',     color: 'text-red-700',     label: 'Expired' },
    };
    const c = config[status] || config.active;
    return (
        <span className={`inline-flex items-center text-[11px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap ${c.bg} ${c.color}`}>
      {c.label}
    </span>
    );
}

/* ---------------------------------------------------------------
   CURRENT SUBSCRIPTION CARD — mirrors dashboard StatCard grid + progress
--------------------------------------------------------------- */
function CurrentSubscriptionCard({ pharmacy}) {
    const msPerDay = 1000 * 60 * 60 * 24;
    const sub = MOCK_CURRENT_SUB;
    const progress = Math.min(100, Math.max(0, (sub.seatsUsed / sub.seatsTotal) * 100));

    return (
        <Card className="mt-6 p-6 sm:p-7 shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-start justify-between gap-4 flex-wrap mb-6">
                <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 mb-2">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Current subscription
                    </div>
                    <h3 className="text-xl font-extrabold tracking-tight mb-1">{pharmacy.pharmacy_name}</h3>
                    <p className="text-sm text-muted-foreground">
                        Plan: <strong className="text-foreground">{pharmacy.subscription_name}</strong> · Billing:{' '}
                        <strong className="text-foreground">{pharmacy?.plan?.period}</strong>
                    </p>
                </div>
                <StatusPill status="active" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <StatBlock
                    label="Renews on"
                    value={new Date(pharmacy.subscription_date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                    icon={Clock}
                    hint={`${Math.ceil((new Date(pharmacy.subscription_date) - new Date())/msPerDay )} days remaining`}
                />
                <StatBlock label="Amount" value={`${parseInt(pharmacy.subscription_amount).toLocaleString()}/mo`} icon={CreditCard} hint="Auto-renew on" />
                <StatBlock label="Branches" value={`${pharmacy?.branch?.length}`} icon={Building2} />
                <StatBlock label="No of Staffs" value={pharmacy?.users.length} icon={FileText} />
            </div>

            <div className="mb-6">
                <div className="flex justify-between text-xs mb-2">
                    <span className="text-muted-foreground font-semibold">Staff seats</span>
                    <span className="font-bold">{sub.seatsUsed} / {sub.seatsTotal} used</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-teal-600 to-teal-400 rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            <div className="flex flex-wrap gap-2.5 items-center">
                <Button size="lg">
                    <Download className="w-4 h-4 mr-2" /> Download invoice
                </Button>
                <Button variant="outline" size="lg">Manage payment method</Button>
                <Button asChild variant="ghost" size="lg">
                    <Link to="/contact">Cancel auto-renew</Link>
                </Button>
            </div>
        </Card>
    );
}

function StatBlock({ label, value, icon: Icon, hint }) {
    return (
        <div className="bg-muted/60 rounded-xl p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground mb-1.5">
                <Icon className="w-3 h-3" /> {label}
            </div>
            <div className="text-base font-extrabold tracking-tight">{value}</div>
            {hint && <div className="text-[11px] text-muted-foreground mt-1">{hint}</div>}
        </div>
    );
}

/* ---------------------------------------------------------------
   BILLING TOGGLE — mirrors dashboard segmented period selector
--------------------------------------------------------------- */
function BillingToggle({ value, onChange }) {
    return (
        <div className="flex justify-center">
            <div className="inline-flex bg-background border rounded-full p-1 shadow-sm">
                <button
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                        value === 'monthly'
                            ? 'bg-primary text-primary-foreground shadow-md shadow-primary/30'
                            : 'text-muted-foreground hover:text-foreground'
                    }`}
                    onClick={() => onChange('monthly')}
                >
                    Monthly
                </button>

                <button
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                        value === 'quarterly'
                            ? 'bg-primary text-primary-foreground shadow-md shadow-primary/30'
                            : 'text-muted-foreground hover:text-foreground'
                    }`}
                    onClick={() => onChange('quarterly')}
                >
                    quarterly
                </button>
                <button
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                        value === 'half'
                            ? 'bg-primary text-primary-foreground shadow-md shadow-primary/30'
                            : 'text-muted-foreground hover:text-foreground'
                    }`}
                    onClick={() => onChange('half')}
                >
                    half
                </button>
                <button
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                        value === 'yearly'
                            ? 'bg-primary text-primary-foreground shadow-md shadow-primary/30'
                            : 'text-muted-foreground hover:text-foreground'
                    }`}
                    onClick={() => onChange('yearly')}
                >
                    Yearly
                    <span
                        className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full tracking-wide ${
                            value === 'yearly' ? 'bg-white/25 text-white' : 'bg-amber-100 text-amber-700'
                        }`}
                    >
            Save 2 months
          </span>
                </button>
            </div>
        </div>
    );
}

/* ---------------------------------------------------------------
   PLAN CARD — mirrors dashboard StatCard / card hover pattern
--------------------------------------------------------------- */
function PlanCard({ plan, billingCycle, selectedPharmacy, isCurrent, selectedPlan, setSelectedPlan}) {
    const price = billingCycle === 'monthly' ? plan.monthly : plan.yearly;
    const period = billingCycle === 'monthly' ? '/month' : '/year';
    const perMonth =
        billingCycle === 'yearly' && plan.yearly
            ? Math.round(plan.yearly / 12).toLocaleString()
            : null;

    return (
        <Card
            /*className={`relative p-7 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}*/

            className={`relative p-7 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                plan.id == selectedPlan?.id ? 'border-2 border-primary shadow-xl' : 'hover:border-primary/40'
            }`}
            onClick={()=>{setSelectedPlan(plan) }}
        >
            {plan.id == selectedPlan?.id && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[11px] font-extrabold px-3 py-1 rounded-full tracking-wide whitespace-nowrap">
                    Selected
                </div>
            )}
            {isCurrent && (
                <div className="absolute top-4 right-4 text-[10.5px] font-extrabold tracking-wide px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700">
                    YOUR CURRENT PLAN
                </div>
            )}

            <div className="mb-5">
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3.5">
                  {/*  <Icon className="w-5 h-5" />*/}
                </div>
                <h3 className="text-xl font-extrabold mb-1.5">{plan?.plan_name}</h3>
                {/*<p className="text-sm text-muted-foreground leading-relaxed">{plan?.tagline}</p>*/}
            </div>

            <div className="mb-6 min-h-[72px]">
                {plan?.isCustom ? (
                    <div className="text-2xl font-extrabold tracking-tight text-foreground pt-2">
                        Custom pricing
                    </div>
                ) : (
                    <>
                        <div className="text-4xl font-extrabold tracking-tight leading-none">
                            ₦{parseInt(plan?.plan_amount).toLocaleString()}
                            <span className="text-sm font-medium text-muted-foreground ml-1">{plan.duration}</span>
                        </div>
                        {perMonth && (
                            <div className="text-xs text-muted-foreground mt-1.5">
                                ≈ ₦{perMonth}/mo billed yearly
                            </div>
                        )}
                    </>
                )}
            </div>

            <ul className="space-y-2.5 mb-6 flex-1">
                {plan?.feature?.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{f}</span>
                    </li>
                ))}
            </ul>

            <div className="flex flex-col gap-2">
                {plan?.isCustom ? (
                    <Button asChild variant="outline" size="lg" className="w-full">
                        <Link to="/contact">{plan?.cta}</Link>
                    </Button>
                ) : (
                    <Button asChild variant={plan?.popular ? 'default' : 'outline'} size="lg" className="w-full">
                        <Link to="/onboarding">
                            { 'Get started'} <ArrowRight className="w-4 h-4 ml-1" />
                        </Link>
                    </Button>
                )}
                {isCurrent && (
                    <p className="text-center text-xs text-muted-foreground">
                        Auto-renews. No action needed.
                    </p>
                )}
            </div>
        </Card>
    );
}

/* ---------------------------------------------------------------
   BILLING FAQ — mirrors dashboard empty-state collapsible pattern
--------------------------------------------------------------- */
function BillingFAQ() {
    const [open, setOpen] = useState(0);
    return (
        <section className="py-16 bg-background">
            <div className="container mx-auto px-4 max-w-3xl">
                <SectionHeading eyebrow="Billing questions" title="Answers before you renew" />

                <div className="space-y-3">
                    {BILLING_FAQS.map((f, i) => {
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

                <Card className="mt-10 p-6 text-center bg-muted/40">
                    <Sparkles className="w-5 h-5 text-primary mx-auto mb-2" />
                    <h4 className="text-base font-extrabold mb-1.5">Still have questions?</h4>
                    <p className="text-sm text-muted-foreground mb-4">
                        Our billing team responds within a few hours on weekdays.
                    </p>
                    <Button asChild>
                        <Link to="/contact">Contact support</Link>
                    </Button>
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
        <div className="text-center max-w-2xl mx-auto mb-8">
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