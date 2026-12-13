import React, {useEffect, useState} from 'react';
import {Link, useNavigate, useSearchParams} from 'react-router-dom';
import {
    Building2, MapPin, Phone, Mail, Hash, User, Lock, Calendar,
    CheckCircle2, ArrowRight, ArrowLeft, Loader2, Shield, Crown,
    Zap, Sparkles, BadgeCheck, Eye, EyeOff, AlertCircle, Store,
    ChevronRight, PartyPopper,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import NavHeader from '../../components/common/NavHeader.jsx';
import axiosClient from "../../service/axiosClient.js";

/* ---------------------------------------------------------------
   PLANS (kept in sync with Subscription page)
--------------------------------------------------------------- */
const PLANS = [
    {
        id: 'starter', name: 'Starter', icon: Zap,
        tagline: 'For single-branch pharmacies getting started.',
        monthly: 4500, yearly: 45000,
        features: ['1 branch', 'Up to 1,000 drugs', 'Sales & receipts', 'Expiry alerts', 'Email support'],
    },
    {
        id: 'growth', name: 'Growth', icon: Crown, popular: true,
        tagline: 'For growing pharmacies that need analytics.',
        monthly: 9500, yearly: 95000,
        features: ['Up to 3 branches', 'Unlimited drugs', 'Profit & expense analytics', 'Staff roles & audit trail', 'Priority WhatsApp support'],
    },
    {
        id: 'enterprise', name: 'Enterprise', icon: Shield, isCustom: true,
        tagline: 'For pharmacy groups and chains.',
        monthly: null, yearly: null,
        features: ['Unlimited branches', 'Advanced analytics & exports', 'Dedicated account manager', 'On-site training', 'Custom integrations'],
    },
];

const STEPS = [
    { id: 1, label: 'Pharmacy', icon: Building2 },
    { id: 2, label: 'Branch',   icon: Store },
    { id: 3, label: 'Account',  icon: User },
    { id: 4, label: 'Plan',     icon: Crown },
];

/* ---------------------------------------------------------------
   PAGE
--------------------------------------------------------------- */
export default function Onboarding() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [billingCycle, setBillingCycle] = useState('monthly');
    const [submitting, setSubmitting] = useState(false);
    const [plan, setPlan] = useState([]);
    const [currentPlan, setCurrentPlan] = useState({});
    const [selectedPharmacy, setSelectedPharmacy] = useState({});
    const [done, setDone] = useState(false);
    const [searchParams] = useSearchParams();


    const [form, setForm] = useState({
        pharmacyName: '', pharmacyEmail: '', pharmacyAddress: '',
        pharmacyPhone: '', registrationNo: '',
        branchName: '', branchLocation: '', branchPhone: '',
        username: '', userEmail: '', userPassword: '', userPhone: '', userDob: '',
        plan: '',
    });

    const [errors, setErrors] = useState({});

    /*fetch the onboarding Plan*/

    useEffect(()=>{
        axiosClient.get('/getOnboardingPlan')
            .then((({data})=>{
                setPlan(data.data.plan)
            }))
    },[])

    useEffect(()=>{
        if (searchParams && searchParams.get('message') == 'success'){

            axiosClient.get(`/getPharmacy?detail=${searchParams.get('pharmacy_regID')}`)
                .then(({data})=>{
                    console.log(data.data.pharmacy)

                    setSelectedPharmacy(data.data.pharmacy[0])

                    if (plan){
                        const currentPlan = plan.find(item=>item.id == searchParams.get('plan_id'))
                       setCurrentPlan(currentPlan)
                        console.log(currentPlan)
                    }
                    setDone(true)

                }).catch(e=>console.log(e))
        }else  if (searchParams && searchParams.get('message')== 'failed') {
            alert('transaction failed')
        }
    },[searchParams,plan])


    const update = (key, val) => {
        setForm((f) => ({ ...f, [key]: val }));
        if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
    };

    /* ---------- validation per step ---------- */
    const validateStep = (s) => {
        const e = {};
        if (s === 1) {
            if (!form.pharmacyName.trim()) e.pharmacyName = 'Pharmacy name is required';
            if (!form.pharmacyEmail.trim()) e.pharmacyEmail = 'Email is required';
            else if (!/^\S+@\S+\.\S+$/.test(form.pharmacyEmail)) e.pharmacyEmail = 'Enter a valid email';
            if (!form.pharmacyAddress.trim()) e.pharmacyAddress = 'Address is required';
            if (!form.pharmacyPhone.trim()) e.pharmacyPhone = 'Phone number is required';
            if (!form.registrationNo.trim()) e.registrationNo = 'Registration number is required';
        }
        if (s === 2) {
            if (!form.branchName.trim()) e.branchName = 'Branch name is required';
            if (!form.branchLocation.trim()) e.branchLocation = 'Branch location is required';
            if (!form.branchPhone.trim()) e.branchPhone = 'Branch phone is required';
        }
        if (s === 3) {
            if (!form.username.trim()) e.username = 'Username is required';
            if (!form.userEmail.trim()) e.userEmail = 'Email is required';
            else if (!/^\S+@\S+\.\S+$/.test(form.userEmail)) e.userEmail = 'Enter a valid email';
            if (!form.userPassword) e.userPassword = 'Password is required';
            else if (form.userPassword.length < 8) e.userPassword = 'At least 8 characters';
            if (!form.userPhone.trim()) e.userPhone = 'Phone number is required';
            if (!form.userDob) e.userDob = 'Date of birth is required';
        }
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const next = () => {
        if (!validateStep(step)) return;
        setStep((s) => Math.min(4, s + 1));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const back = () => {
        setStep((s) => Math.max(1, s - 1));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const submit = () => {

        console.log(form)

        const payload = {
            'pharmacy_name' : form.pharmacyName,
            'reg_ID' : form.registrationNo,
            'pharmacy_phone_no' : form.pharmacyPhone,
            'pharmacy_email' : form.pharmacyEmail,
            'branch_name' : form.branchName,
            'branch_address' : form.branchLocation,
            'branch_phone_no' : form.branchPhone,
            'user_name' : form.username,
            'user_email' : form.userEmail,
            'password' : form.userPassword,
            'user_phone_no' : form.userPhone,
            'user_address' : form.pharmacyAddress,
            'dateOfBirth' : form.userPassword,
            'plan_id' : form.plan,
        }

        axiosClient.post('/initializeEnrollmentPayment',payload)
            .then(({data})=>{
                console.log(data.data.authorization_url)
                window.location.href = data.data.authorization_url
            })
        setSubmitting(true);
        // TODO: replace with real API call
        setTimeout(() => {
            setSubmitting(false);
            /*setDone(true);*/
        }, 1400);
    };

    /* ---------- success screen ---------- */
    if (done) {
        const selectedPlan = plan.find((p) => p.id === form.plan);
        return (
            <section className="py-16 bg-background">
                <div className="container mx-auto px-4 max-w-2xl">
                    <Card className="p-10 sm:p-12 text-center shadow-xl animate-in fade-in zoom-in-95 duration-300">
                        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-5">
                            <PartyPopper className="w-8 h-8" />
                        </div>
                        <h1 className="text-3xl font-extrabold tracking-tight mb-3">
                            Welcome to PIMA 🎉
                        </h1>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-7">
                            <strong className="text-foreground">{selectedPharmacy?.pharmacy_name}</strong> is now onboarded on the{' '}
                            <strong className="text-foreground">{selectedPlan?.plan_name}</strong> plan. We've sent a
                            verification link to <strong className="text-foreground">{selectedPharmacy.email}</strong>.
                        </p>
                        <div className="flex flex-wrap gap-2.5 justify-center">
                            <Button size="lg" onClick={() => navigate('/login')}>
                                Go to dashboard <ArrowRight className="w-4 h-4 ml-1" />
                            </Button>
                            <Button asChild variant="ghost" size="lg">
                                <Link to="/">Back to home</Link>
                            </Button>
                        </div>
                    </Card>
                </div>
            </section>
        );
    }

    return (
        <>
            <NavHeader />

            {/* Hero */}
            <section className="relative overflow-hidden bg-gradient-to-b from-teal-50 via-background to-muted/30 py-16">
                <div className="absolute -top-40 right-0 w-[480px] h-[480px] rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />
                <div className="container mx-auto px-4 relative text-center max-w-3xl">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-primary mb-3">
            Get started with PIMA
          </span>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-3">
                        Set up your pharmacy in minutes.
                    </h1>
                    <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                        Four quick steps to digitize your inventory, track expiries, and see real profits.
                    </p>
                </div>
            </section>

            {/* Stepper + Form */}
            <section className="py-12 bg-background">
                <div className="container mx-auto px-4 max-w-3xl">
                    <Stepper current={step} />

                    <Card className="p-7 sm:p-9 shadow-lg">
                        {step === 1 && (
                            <FormStep
                                title="Pharmacy details"
                                subtitle="Tell us about your business. This appears on receipts and reports."
                            >
                                <Field label="Pharmacy name" icon={Building2} required error={errors.pharmacyName}>
                                    <input
                                        value={form.pharmacyName}
                                        onChange={(e) => update('pharmacyName', e.target.value)}
                                        placeholder="e.g. GreenCross Pharmacy"
                                    />
                                </Field>
                                <Field label="Pharmacy email" icon={Mail} required error={errors.pharmacyEmail}>
                                    <input
                                        type="email"
                                        value={form.pharmacyEmail}
                                        onChange={(e) => update('pharmacyEmail', e.target.value)}
                                        placeholder="contact@pharmacy.com"
                                    />
                                </Field>
                                <Field label="Pharmacy address" icon={MapPin} required error={errors.pharmacyAddress} full>
                                    <input
                                        value={form.pharmacyAddress}
                                        onChange={(e) => update('pharmacyAddress', e.target.value)}
                                        placeholder="Street, City, State"
                                    />
                                </Field>
                                <Field label="Pharmacy phone" icon={Phone} required error={errors.pharmacyPhone}>
                                    <input
                                        value={form.pharmacyPhone}
                                        onChange={(e) => update('pharmacyPhone', e.target.value)}
                                        placeholder="+234 800 000 0000"
                                    />
                                </Field>
                                <Field label="Registration number" icon={Hash} required error={errors.registrationNo}>
                                    <input
                                        value={form.registrationNo}
                                        onChange={(e) => update('registrationNo', e.target.value)}
                                        placeholder="PCN/2024/00000"
                                    />
                                </Field>
                            </FormStep>
                        )}

                        {step === 2 && (
                            <FormStep title="Your first branch" subtitle="You can add more branches later from your dashboard." >
                                <Field label="Branch name" icon={Store} required error={errors.branchName} full>
                                    <input
                                        value={form.branchName}
                                        onChange={(e) => update('branchName', e.target.value)}
                                        placeholder="e.g. Main Branch"
                                    />
                                </Field>
                                <Field label="Branch location" icon={MapPin} required error={errors.branchLocation} full>
                                    <input
                                        value={form.branchLocation}
                                        onChange={(e) => update('branchLocation', e.target.value)}
                                        placeholder="Full address of this branch"
                                    />
                                </Field>
                                <Field label="Branch phone" icon={Phone} required error={errors.branchPhone} full>
                                    <input
                                        value={form.branchPhone}
                                        onChange={(e) => update('branchPhone', e.target.value)}
                                        placeholder="+234 800 000 0000"
                                    />
                                </Field>
                            </FormStep>
                        )}

                        {step === 3 && (
                            <FormStep title="Create your admin account" subtitle="This will be the owner/manager account for your pharmacy.">
                                <Field label="Username" icon={User} required error={errors.username}>
                                    <input
                                        value={form.username}
                                        onChange={(e) => update('username', e.target.value)}
                                        placeholder="e.g. chioma_ok"
                                    />
                                </Field>
                                <Field label="Email" icon={Mail} required error={errors.userEmail}>
                                    <input
                                        type="email"
                                        value={form.userEmail}
                                        onChange={(e) => update('userEmail', e.target.value)}
                                        placeholder="you@pharmacy.com"
                                    />
                                </Field>
                                <PasswordField
                                    value={form.userPassword}
                                    onChange={(v) => update('userPassword', v)}
                                    error={errors.userPassword}
                                />
                                <Field label="Phone number" icon={Phone} required error={errors.userPhone}>
                                    <input
                                        value={form.userPhone}
                                        onChange={(e) => update('userPhone', e.target.value)}
                                        placeholder="+234 800 000 0000"
                                    />
                                </Field>
                                <Field label="Date of birth" icon={Calendar} required error={errors.userDob} full>
                                    <input
                                        type="date"
                                        value={form.userDob}
                                        onChange={(e) => update('userDob', e.target.value)}
                                    />
                                </Field>
                            </FormStep>
                        )}

                        {step === 4 && (
                            <FormStep title="Choose your plan" subtitle="You can change or cancel anytime. 14-day money-back guarantee.">
                                <div className="col-span-full">
                                    {billingCycle == 'monthly' ?
                                        <PlanSelector
                                        plans={plan?.filter((item)=>item.period =='monthly')}
                                        billingCycle={billingCycle}
                                        setBillingCycle={setBillingCycle}
                                        selected={form.plan}
                                        onSelect={(id) => update('plan', id)}
                                    /> :
                                        billingCycle == 'quarterly' ?
                                            <PlanSelector
                                                plans={plan?.filter((item)=>item.period =='quarterly')}
                                                billingCycle={billingCycle}
                                                setBillingCycle={setBillingCycle}
                                                selected={form.plan}
                                                onSelect={(id) => update('plan', id)}
                                            /> :
                                            billingCycle == 'half' ?
                                                <PlanSelector
                                                    plans={plan?.filter((item)=>item.period =='half')}
                                                    billingCycle={billingCycle}
                                                    setBillingCycle={setBillingCycle}
                                                    selected={form.plan}
                                                    onSelect={(id) => update('plan', id)}
                                                /> :

                                                    <PlanSelector
                                                        plans={plan?.filter((item)=>item.period =='yearly')}
                                                        billingCycle={billingCycle}
                                                        setBillingCycle={setBillingCycle}
                                                        selected={form.plan}
                                                        onSelect={(id) => update('plan', id)}
                                                    /> }

                                </div>
                            </FormStep>
                        )}

                        {/* Footer actions */}
                        <div className="flex items-center justify-between gap-3 mt-8 pt-6 border-t">
                            {step > 1 ? (
                                <Button variant="outline" size="lg" onClick={back}>
                                    <ArrowLeft className="w-4 h-4 mr-2" /> Back
                                </Button>
                            ) : (
                                <span />
                            )}

                            {step < 4 ? (
                                <Button size="lg" onClick={next}>
                                    Continue <ArrowRight className="w-4 h-4 ml-1" />
                                </Button>
                            ) : (
                                <Button size="lg" onClick={submit} disabled={submitting}>
                                    {submitting ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Creating account…
                                        </>
                                    ) : (
                                        <>
                                            Complete onboarding <CheckCircle2 className="w-4 h-4 ml-1" />
                                        </>
                                    )}
                                </Button>
                            )}
                        </div>
                    </Card>

                    <p className="text-center text-xs text-muted-foreground mt-5">
                        By continuing you agree to PIMA's{' '}
                        <Link to="/terms" className="text-primary font-semibold hover:underline">Terms</Link> and{' '}
                        <Link to="/privacy" className="text-primary font-semibold hover:underline">Privacy Policy</Link>.
                    </p>
                </div>
            </section>
        </>
    );
}

/* ---------------------------------------------------------------
   STEPPER — mirrors dashboard period-toggle pill row
--------------------------------------------------------------- */
function Stepper({ current }) {
    return (
        <div className="flex items-center justify-center flex-wrap gap-0 mb-8">
            {STEPS.map((s, i) => {
                const state = current > s.id ? 'done' : current === s.id ? 'active' : 'todo';
                const Icon = s.icon;
                return (
                    <div key={s.id} className="flex items-center">
                        <div className="flex flex-col items-center gap-2 min-w-[78px]">
                            <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                                    state === 'active'
                                        ? 'bg-primary text-primary-foreground border-transparent shadow-[0_0_0_4px_rgba(13,148,136,0.15)]'
                                        : state === 'done'
                                            ? 'bg-emerald-50 text-emerald-600 border-emerald-500'
                                            : 'bg-muted text-muted-foreground border-transparent'
                                }`}
                            >
                                {state === 'done' ? <CheckCircle2 className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                            </div>
                            <span
                                className={`text-xs font-bold ${
                                    state === 'active'
                                        ? 'text-primary'
                                        : state === 'done'
                                            ? 'text-emerald-600'
                                            : 'text-muted-foreground'
                                }`}
                            >
                {s.label}
              </span>
                        </div>
                        {i < STEPS.length - 1 && (
                            <div
                                className={`h-0.5 w-12 mx-1.5 mb-6 transition-colors ${
                                    current > s.id ? 'bg-emerald-500' : 'bg-muted'
                                }`}
                            />
                        )}
                    </div>
                );
            })}
        </div>
    );
}

/* ---------------------------------------------------------------
   FORM STEP WRAPPER
--------------------------------------------------------------- */
function FormStep({ title, subtitle, children }) {
    return (
        <div>
            <h2 className="text-2xl font-extrabold tracking-tight mb-1.5">{title}</h2>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{subtitle}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">{children}</div>
        </div>
    );
}

/* ---------------------------------------------------------------
   FIELD — matches dashboard input focus ring conventions
--------------------------------------------------------------- */
function Field({ label, icon: Icon, required, error, full, children }) {
    return (
        <div className={full ? 'sm:col-span-2' : ''}>
            <label className="flex items-center gap-1.5 text-xs font-bold text-foreground mb-2">
                {Icon && <Icon className="w-3 h-3" />}
                {label}
                {required && <span className="text-red-500">*</span>}
            </label>
            <div
                className={`rounded-lg bg-background border-2 transition-all focus-within:border-primary focus-within:shadow-[0_0_0_4px_rgba(13,148,136,0.10)] ${
                    error ? 'border-red-500' : 'border-input'
                }`}
            >
                {React.cloneElement(children, {
                    className:
                        'w-full bg-transparent border-none outline-none px-3.5 py-3 text-sm rounded-lg ' +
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
   PASSWORD FIELD
--------------------------------------------------------------- */
function PasswordField({ value, onChange, error }) {
    const [show, setShow] = useState(false);
    return (
        <div>
            <label className="flex items-center gap-1.5 text-xs font-bold text-foreground mb-2">
                <Lock className="w-3 h-3" /> Password <span className="text-red-500">*</span>
            </label>
            <div
                className={`relative rounded-lg bg-background border-2 transition-all focus-within:border-primary focus-within:shadow-[0_0_0_4px_rgba(13,148,136,0.10)] ${
                    error ? 'border-red-500' : 'border-input'
                }`}
            >
                <input
                    type={show ? 'text' : 'password'}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full bg-transparent border-none outline-none px-3.5 py-3 pr-11 text-sm rounded-lg"
                />
                <button
                    type="button"
                    onClick={() => setShow((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1"
                    aria-label={show ? 'Hide password' : 'Show password'}
                >
                    {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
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
   PLAN SELECTOR — mirrors dashboard period-toggle + StatCard hover
--------------------------------------------------------------- */
function PlanSelector({ plans, billingCycle, setBillingCycle, selected, onSelect }) {
    return (
        <div>
            {/* Billing toggle */}
            <div className="flex justify-center mb-6">
                <div className="inline-flex bg-background border rounded-full p-1 shadow-sm">
                    <button
                        type="button"
                        className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                            billingCycle === 'monthly'
                                ? 'bg-primary text-primary-foreground shadow-md shadow-primary/30'
                                : 'text-muted-foreground hover:text-foreground'
                        }`}
                        onClick={() => setBillingCycle('monthly')}
                    >
                        Monthly
                    </button>
                    <button
                        type="button"
                        className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                            billingCycle === 'quarterly'
                                ? 'bg-primary text-primary-foreground shadow-md shadow-primary/30'
                                : 'text-muted-foreground hover:text-foreground'
                        }`}
                        onClick={() => setBillingCycle('quarterly')}
                    >
                        Quarterly
                    </button>
                    <button
                        type="button"
                        className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                            billingCycle === 'half'
                                ? 'bg-primary text-primary-foreground shadow-md shadow-primary/30'
                                : 'text-muted-foreground hover:text-foreground'
                        }`}
                        onClick={() => setBillingCycle('half')}
                    >
                        Half
                    </button>
                    <button
                        type="button"
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                            billingCycle === 'yearly'
                                ? 'bg-primary text-primary-foreground shadow-md shadow-primary/30'
                                : 'text-muted-foreground hover:text-foreground'
                        }`}
                        onClick={() => setBillingCycle('yearly')}
                    >
                        Yearly
                        <span
                            className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                                billingCycle === 'yearly' ? 'bg-white/25 text-white' : 'bg-amber-100 text-amber-700'
                            }`}
                        >
              Save 2 months
            </span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {plans.map((p) => {
                    const Icon = p?.icon;
                    const isSel = selected === p.id;
                    const price = billingCycle === 'monthly' ? p?.monthly : p?.yearly;
                    const period = billingCycle === 'monthly' ? '/mo' : billingCycle === 'quarterly'? '/qtr' : billingCycle === 'half'? '/hlf' : '/yr' ;
                    return (
                        <button
                            key={p.id}
                            type="button"
                            className={`relative text-left bg-background border-2 rounded-xl p-4 transition-all ${
                                isSel
                                    ? 'border-primary shadow-[0_0_0_3px_rgba(13,148,136,0.10)]'
                                    : p?.popular
                                        ? 'border-border bg-gradient-to-b from-teal-50/60 to-background hover:border-primary/40'
                                        : 'border-border hover:border-primary/40'
                            }`}
                            onClick={() => onSelect(p.id)}
                        >
                            {p?.popular && (
                                <div className="absolute -top-2 right-3 bg-primary text-primary-foreground text-[9.5px] font-extrabold tracking-wide px-2 py-0.5 rounded-full">
                                    POPULAR
                                </div>
                            )}
                            <div className="flex items-start gap-2.5 mb-3">
                                {/*<div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                                    <Icon className="w-4.5 h-4.5" />
                                </div>*/}
                                <div className="flex-1 min-w-0">
                                    <div className="text-sm font-extrabold mb-0.5">{p?.plan_name}</div>
                                    <div className="text-[11.5px] text-muted-foreground leading-snug">{p?.duration}</div>
                                </div>
                                <div
                                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                                        isSel
                                            ? 'bg-primary border-primary text-white'
                                            : 'border-input text-transparent'
                                    }`}
                                >
                                    {isSel && <CheckCircle2 className="w-3 h-3" />}
                                </div>
                            </div>
                            <div className="text-xl font-extrabold tracking-tight mb-2.5">
                               {/* {p?.isCustom ? 'Custom' : `₦${parseInt(p.price_amount).toLocaleString()}${period}`}*/}
                                {`₦${parseInt(p?.plan_amount).toLocaleString()}${period}`}
                            </div>
                            <ul className="space-y-1">
                                {p?.feature.slice(0, 3).map((f) => (
                                    <li key={f} className="flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
                                        <CheckCircle2 className="w-3 h-3 text-primary flex-shrink-0" /> {f}
                                    </li>
                                ))}
                            </ul>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}