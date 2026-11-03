import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ShieldCheck, TrendingUp, BellRing, Package } from 'lucide-react';

const slides = [
    {
        eyebrow: 'Pharmacy Inventory Management',
        title: 'Run your pharmacy with total clarity.',
        subtitle: 'Track every drug, monitor profit and expenses, and catch expiring stock before it costs you — from one beautifully simple dashboard.',
        cta: 'Start Free Onboarding',
        ctaTo: '/onboarding',
        secondary: 'View Pricing',
        secondaryTo: '/subscription',
        icon: Package,
        accent: '#0d9488',
    },
    {
        eyebrow: 'Smart Analytics',
        title: 'Know your profit. Down to the naira.',
        subtitle: 'Real-time dashboards reveal profit margins, expense trends, and best-selling drugs so you can make smarter purchasing decisions.',
        cta: 'Explore Plans',
        ctaTo: '/subscription',
        secondary: 'Learn More',
        secondaryTo: '/about',
        icon: TrendingUp,
        accent: '#0ea5e9',
    },
    {
        eyebrow: 'Expiry Tracking',
        title: 'Never lose money to expired drugs.',
        subtitle: 'Automated alerts warn you weeks before drugs expire, so you can discount, return, or redistribute stock before it becomes waste.',
        cta: 'Get Started Today',
        ctaTo: '/onboarding',
        secondary: 'Contact Sales',
        secondaryTo: '/contact',
        icon: BellRing,
        accent: '#f59e0b',
    },
];

export default function HeroSlider() {
    const [current, setCurrent] = useState(0);

    const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), []);
    const prev = useCallback(() => setCurrent((c) => (c - 1 + slides.length) % slides.length), []);

    useEffect(() => {
        const timer = setInterval(next, 6500);
        return () => clearInterval(timer);
    }, [next]);

    return (
        <section style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(160deg, #f0fdfa 0%, #ffffff 55%, #f8fafc 100%)' }}>
            {/* Decorative gradients */}
            <div style={{
                position: 'absolute', top: -160, right: -160, width: 480, height: 480,
                borderRadius: '50%', background: 'radial-gradient(circle, rgba(13,148,136,0.14), transparent 70%)',
                pointerEvents: 'none',
            }} />
            <div style={{
                position: 'absolute', bottom: -200, left: -100, width: 420, height: 420,
                borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.10), transparent 70%)',
                pointerEvents: 'none',
            }} />

            <div className="container" style={{ position: 'relative', padding: '80px 24px 100px' }}>
                {slides.map((slide, i) => {
                    const Icon = slide.icon;
                    const active = i === current;
                    return (
                        <div
                            key={i}
                            style={{
                                display: active ? 'grid' : 'none',
                                gridTemplateColumns: '1.1fr 0.9fr',
                                alignItems: 'center',
                                gap: 56,
                                animation: active ? 'fadeInUp 0.6s ease' : 'none',
                            }}
                            className="hero-slide"
                        >
                            <div>
                <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: 8,
                    background: 'var(--white)', border: '1px solid var(--primary-100)',
                    color: 'var(--primary-dark)', fontWeight: 600, fontSize: 13,
                    padding: '8px 14px', borderRadius: 999, marginBottom: 24,
                    boxShadow: 'var(--shadow-sm)',
                }}>
                  <ShieldCheck size={15} />
                    {slide.eyebrow}
                </span>
                                <h1 style={{ fontSize: 'clamp(34px, 5vw, 56px)', fontWeight: 800, marginBottom: 24, letterSpacing: '-0.03em' }}>
                                    {slide.title}
                                </h1>
                                <p style={{ fontSize: 18, color: 'var(--gray-500)', lineHeight: 1.7, marginBottom: 36, maxWidth: 520 }}>
                                    {slide.subtitle}
                                </p>
                                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                                    <Link to={slide.ctaTo} className="btn btn-primary btn-lg">{slide.cta}</Link>
                                    <Link to={slide.secondaryTo} className="btn btn-secondary btn-lg">{slide.secondary}</Link>
                                </div>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'center' }}>
                                <HeroVisual accent={slide.accent} Icon={Icon} index={i} />
                            </div>
                        </div>
                    );
                })}

                {/* Controls */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 48, flexWrap: 'wrap', gap: 16 }}>
                    <div style={{ display: 'flex', gap: 8 }}>
                        {slides.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrent(i)}
                                aria-label={`Go to slide ${i + 1}`}
                                style={{
                                    width: i === current ? 32 : 10,
                                    height: 10,
                                    borderRadius: 5,
                                    background: i === current ? 'var(--primary)' : 'var(--gray-300)',
                                    transition: 'all 0.3s ease',
                                }}
                            />
                        ))}
                    </div>
                    <div style={{ display: 'flex', gap: 10 }}>
                        <button onClick={prev} aria-label="Previous slide" className="btn btn-secondary" style={{ width: 44, height: 44, padding: 0, borderRadius: 999 }}>
                            <ChevronLeft size={20} />
                        </button>
                        <button onClick={next} aria-label="Next slide" className="btn btn-secondary" style={{ width: 44, height: 44, padding: 0, borderRadius: 999 }}>
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 900px) {
          .hero-slide { grid-template-columns: 1fr !important; gap: 40px !important; }
          .hero-visual-wrap { display: none !important; }
        }
      `}</style>
        </section>
    );
}

function HeroVisual({ accent, Icon, index }) {
    return (
        <div className="hero-visual-wrap" style={{ position: 'relative', width: '100%', maxWidth: 420 }}>
            {/* Main dashboard card */}
            <div style={{
                background: 'var(--white)',
                borderRadius: 20,
                boxShadow: 'var(--shadow-xl)',
                border: '1px solid var(--gray-100)',
                padding: 24,
                position: 'relative',
                zIndex: 2,
            }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 36, height: 36, borderRadius: 9, background: accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Icon size={18} color="#fff" />
                        </div>
                        <div>
                            <div style={{ fontSize: 13, fontWeight: 700 }}>Live Overview</div>
                            <div style={{ fontSize: 11, color: 'var(--gray-400)' }}>Updated just now</div>
                        </div>
                    </div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--success)', background: 'rgba(16,185,129,0.1)', padding: '4px 10px', borderRadius: 999 }}>● Active</div>
                </div>

                {[
                    { label: 'Total Drugs in Stock', value: '2,847', trend: '+12%', color: accent },
                    { label: "Today's Profit", value: '₦184,500', trend: '+8.4%', color: '#10b981' },
                    { label: 'Expiring in 30 Days', value: '14 items', trend: 'Alert', color: '#f59e0b' },
                ].map((row, i) => (
                    <div key={i} style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        padding: '14px 0', borderBottom: i < 2 ? '1px solid var(--gray-100)' : 'none',
                    }}>
                        <div>
                            <div style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 4 }}>{row.label}</div>
                            <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.02em' }}>{row.value}</div>
                        </div>
                        <div style={{
                            fontSize: 11, fontWeight: 700, color: row.color,
                            background: `${row.color}18`, padding: '4px 10px', borderRadius: 999,
                        }}>
                            {row.trend}
                        </div>
                    </div>
                ))}
            </div>

            {/* Floating mini card — top left */}
            <div style={{
                position: 'absolute', top: -24, left: -28, zIndex: 3,
                background: 'var(--white)', borderRadius: 14, padding: '12px 16px',
                boxShadow: 'var(--shadow-lg)', border: '1px solid var(--gray-100)',
                display: 'flex', alignItems: 'center', gap: 10,
                animation: 'floatY 4s ease-in-out infinite',
            }}>
                <div style={{
                    width: 30, height: 30, borderRadius: 8,
                    background: 'rgba(16,185,129,0.12)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                    <TrendingUp size={15} color="#10b981" />
                </div>
                <div>
                    <div style={{ fontSize: 10, color: 'var(--gray-400)', fontWeight: 600 }}>Monthly Revenue</div>
                    <div style={{ fontSize: 13, fontWeight: 800 }}>₦2.4M <span style={{ color: '#10b981', fontSize: 10 }}>↑ 18%</span></div>
                </div>
            </div>

            {/* Floating mini card — bottom right */}
            <div style={{
                position: 'absolute', bottom: -20, right: -24, zIndex: 3,
                background: 'var(--white)', borderRadius: 14, padding: '12px 16px',
                boxShadow: 'var(--shadow-lg)', border: '1px solid var(--gray-100)',
                display: 'flex', alignItems: 'center', gap: 10,
                animation: 'floatY 4s ease-in-out infinite 1.5s',
            }}>
                <div style={{
                    width: 30, height: 30, borderRadius: 8,
                    background: 'rgba(245,158,11,0.12)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                    <BellRing size={15} color="#f59e0b" />
                </div>
                <div>
                    <div style={{ fontSize: 10, color: 'var(--gray-400)', fontWeight: 600 }}>Expiry Alert</div>
                    <div style={{ fontSize: 13, fontWeight: 800 }}>14 drugs <span style={{ color: '#f59e0b', fontSize: 10 }}>soon</span></div>
                </div>
            </div>

            {/* Decorative background blob behind card */}
            <div style={{
                position: 'absolute', inset: -16, zIndex: 0,
                background: `radial-gradient(circle at 60% 40%, ${accent}22, transparent 65%)`,
                borderRadius: 32, filter: 'blur(6px)',
            }} />

            <style>{`
        @keyframes floatY {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
        </div>
    );
}