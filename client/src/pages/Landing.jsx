import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import Reveal from '../components/Reveal.jsx';
import Marquee from '../components/Marquee.jsx';
import HighlightList from '../components/HighlightList.jsx';
import HeroSlideshow from '../components/HeroSlideshow.jsx';

const BUDGET_RANGES = ['Under $1,000', '$1,000 - $5,000', '$5,000 - $20,000', '$20,000+'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MARQUEE_ITEMS = [
  'Predictive Intelligence',
  'Automation',
  'Executive Reporting',
  'Enterprise Security',
  'Instant Alerts',
  'Pipeline Velocity',
];

const AUDIENCE = ['Sales Leaders', 'Founders', 'Agencies', 'Consultants'];

const SHOWCASE = [
  {
    n: '01',
    kicker: 'Predictive Intelligence',
    title: 'See the deal before it happens',
    desc: 'Our neural engine identifies high-intent leads before your competitors even know they exist, ranking every opportunity by real conversion probability.',
    icon: 'query_stats',
  },
  {
    n: '02',
    kicker: 'Bespoke Privacy',
    title: 'Every touchpoint, encrypted',
    desc: 'Every transaction and interaction is secured with enterprise-grade encryption and executive-level access controls, so sensitive pipeline data stays yours alone.',
    icon: 'lock',
  },
  {
    n: '03',
    kicker: 'Effortless Automation',
    title: 'Sequences that feel human',
    desc: 'Seamless follow-up sequences and status tracking that feel personal, not robotic — so no lead goes cold while you focus on closing.',
    icon: 'auto_awesome',
  },
];

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = 'Name must be at least 2 characters';
  if (!EMAIL_RE.test(form.email.trim())) errors.email = 'Enter a valid email address';
  if (!BUDGET_RANGES.includes(form.budgetRange)) errors.budgetRange = 'Select a budget range';
  if (form.message.trim().length < 10) errors.message = 'Message must be at least 10 characters';
  return errors;
}

export default function Landing() {
  const [form, setForm] = useState({ name: '', email: '', budgetRange: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [serverError, setServerError] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const clientErrors = validate(form);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;

    setSubmitting(true);
    setServerError('');
    try {
      await api.submitLead(form);
      setResult('success');
      setForm({ name: '', email: '', budgetRange: '', message: '' });
      setErrors({});
    } catch (err) {
      if (err.fieldErrors) {
        const flat = {};
        Object.entries(err.fieldErrors).forEach(([k, v]) => {
          flat[k] = v?.[0];
        });
        setErrors(flat);
      } else {
        setServerError(err.message || 'Something went wrong. Please try again.');
      }
      setResult('error');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="font-body-md text-on-surface selection:bg-primary-fixed min-h-screen">
      {/* Floating pill nav */}
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(92%,880px)] rounded-full transition-all duration-500 ${
          scrolled ? 'bg-surface/90 shadow-lg backdrop-blur-md' : 'bg-surface/60 backdrop-blur-sm'
        } border border-outline-variant/30`}
      >
        <div className="flex justify-between items-center px-6 py-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-2xl">leaderboard</span>
            <span className="text-body-lg font-bold text-primary tracking-tight">LeadDesk Mini</span>
          </div>
          <a
            href="#access"
            className="gold-gradient text-on-primary px-5 py-2 rounded-full text-label-md active:scale-95 transition-transform"
          >
            Get Started
          </a>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-margin text-center">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-surface-container-low -z-0 rounded-l-[160px] opacity-50" />
        <div className="relative z-10 max-w-3xl mx-auto space-y-md">
          <div className="inline-flex items-center gap-2 bg-secondary-container/30 px-4 py-1 rounded-full border border-secondary-container text-secondary text-label-md">
            <span className="material-symbols-outlined text-[16px]">verified</span>
            TRUSTED BY GLOBAL ENTERPRISES
          </div>
          <h1 className="text-display-lg text-on-background leading-[1.05]">
            Turn Leads into <span className="text-primary">Geometric Growth</span>
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-xl mx-auto">
            The elite revenue command center designed for high-performing professionals. Precision at every
            touchpoint.
          </p>
          <div className="flex flex-col sm:flex-row gap-sm pt-4 justify-center">
            <a
              href="#access"
              className="gold-gradient text-on-primary px-8 py-4 rounded-xl text-label-lg shadow-lg text-center hover:shadow-primary/20 transition-all"
            >
              Request Elite Access
            </a>
            <Link
              to="/admin/login"
              className="border border-outline px-8 py-4 rounded-xl text-label-lg text-center hover:bg-surface-container transition-all"
            >
              Admin Login
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-on-surface-variant">
          <span className="text-label-md tracking-[0.3em]">SCROLL</span>
          <span className="w-px h-10 bg-outline-variant scroll-indicator-line" />
        </div>
      </header>

      {/* Product showcase slideshow */}
      <section className="py-xl bg-surface-container-lowest">
        <div className="max-w-4xl mx-auto px-margin">
          <Reveal>
            <HeroSlideshow />
          </Reveal>
        </div>
      </section>

      <Marquee items={MARQUEE_ITEMS} />

      {/* Built for / sticky highlight section */}
      <section className="py-xl bg-surface">
        <div className="max-w-6xl mx-auto px-margin grid grid-cols-1 md:grid-cols-2 gap-xl items-start">
          <Reveal>
            <p className="text-label-lg text-primary uppercase tracking-widest mb-sm">Built for</p>
            <HighlightList items={AUDIENCE} />
          </Reveal>
          <Reveal delay={150}>
            <div
              className="relative rounded-[24px] p-lg bg-surface-container-low border border-outline-variant/30 overflow-hidden"
              style={{ backgroundImage: 'radial-gradient(circle, rgba(112,89,0,0.15) 1px, transparent 1px)', backgroundSize: '18px 18px' }}
            >
              <p className="text-headline-md text-on-surface leading-snug">
                "LeadDesk Mini gave our team a single, elegant home for every opportunity — from first touch to
                closed deal."
              </p>
              <p className="mt-md text-label-md text-on-surface-variant uppercase tracking-widest">
                Head of Revenue, Enterprise Client
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Numbered showcase, cinematic reveal */}
      <section className="bg-surface-container-lowest">
        <div className="max-w-6xl mx-auto px-margin py-xl">
          <Reveal>
            <p className="text-label-lg text-primary uppercase tracking-widest">Since 2026</p>
            <h2 className="text-display-lg text-on-background mt-2 mb-xl">Engineered for Revenue Mastery</h2>
          </Reveal>

          <div className="space-y-xl">
            {SHOWCASE.map((item, i) => (
              <Reveal key={item.n} className={`grid grid-cols-1 md:grid-cols-2 gap-gutter items-center`}>
                <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                  <span className="text-label-lg text-outline">{item.n}</span>
                  <p className="text-label-lg text-primary uppercase tracking-widest mt-2">{item.kicker}</p>
                  <h3 className="text-headline-lg text-on-background mt-2 mb-sm">{item.title}</h3>
                  <p className="text-body-lg text-on-surface-variant max-w-md">{item.desc}</p>
                </div>
                <div className={i % 2 === 1 ? 'md:order-1' : ''}>
                  <div className="aspect-[4/3] rounded-[32px] gold-gradient soft-shadow flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-primary text-[96px]">{item.icon}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Capture Section */}
      <section className="py-xl bg-surface" id="access">
        <div className="max-w-5xl mx-auto px-margin">
          <Reveal>
            <div className="bg-surface-container-low rounded-[32px] overflow-hidden border border-outline-variant/20 soft-shadow flex flex-col md:flex-row">
              <div className="md:w-1/2 bg-primary p-lg text-on-primary flex flex-col justify-between gap-lg">
                <HeroSlideshow className="!border-white/20" />
                <div>
                  <h2 className="text-headline-lg mb-sm">Elite Access Request</h2>
                  <p className="text-body-md text-primary-fixed-dim">
                    Our concierge team reviews every application for suitability. Membership is strictly limited.
                  </p>
                </div>
                <div className="space-y-md opacity-80">
                  <div className="flex items-center gap-sm">
                    <span className="material-symbols-outlined">schedule</span>
                    <span className="text-label-md">24-hour response time</span>
                  </div>
                  <div className="flex items-center gap-sm">
                    <span className="material-symbols-outlined">support_agent</span>
                    <span className="text-label-md">Dedicated account partner</span>
                  </div>
                </div>
              </div>

              <div className="md:w-1/2 p-lg bg-surface">
                {result === 'success' ? (
                  <div className="h-full flex flex-col items-center justify-center text-center gap-sm py-lg">
                    <span className="material-symbols-outlined text-primary text-[48px]">check_circle</span>
                    <h3 className="text-headline-md">Request received</h3>
                    <p className="text-body-md text-on-surface-variant max-w-sm">
                      Thank you — our concierge team will reach out within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setResult(null)}
                      className="mt-sm text-label-lg text-primary underline"
                    >
                      Submit another request
                    </button>
                  </div>
                ) : (
                  <form className="grid grid-cols-1 sm:grid-cols-2 gap-md" onSubmit={handleSubmit} noValidate>
                    <div className="space-y-xs">
                      <label className="text-label-lg text-on-surface-variant" htmlFor="name">
                        Full Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        minLength={2}
                        value={form.name}
                        onChange={handleChange}
                        className="w-full bg-surface-container-highest border-none rounded-xl p-md focus:ring-2 focus:ring-primary transition-all text-body-md"
                        placeholder="Alex Sterling"
                      />
                      {errors.name && <p className="text-error text-label-md">{errors.name}</p>}
                    </div>

                    <div className="space-y-xs">
                      <label className="text-label-lg text-on-surface-variant" htmlFor="email">
                        Work Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        className="w-full bg-surface-container-highest border-none rounded-xl p-md focus:ring-2 focus:ring-primary transition-all text-body-md"
                        placeholder="alex@enterprise.com"
                      />
                      {errors.email && <p className="text-error text-label-md">{errors.email}</p>}
                    </div>

                    <div className="sm:col-span-2 space-y-xs">
                      <label className="text-label-lg text-on-surface-variant" htmlFor="budgetRange">
                        Budget Range
                      </label>
                      <select
                        id="budgetRange"
                        name="budgetRange"
                        required
                        value={form.budgetRange}
                        onChange={handleChange}
                        className="w-full bg-surface-container-highest border-none rounded-xl p-md focus:ring-2 focus:ring-primary transition-all text-body-md appearance-none"
                      >
                        <option value="" disabled>
                          Select a range…
                        </option>
                        {BUDGET_RANGES.map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                      {errors.budgetRange && <p className="text-error text-label-md">{errors.budgetRange}</p>}
                    </div>

                    <div className="sm:col-span-2 space-y-xs">
                      <label className="text-label-lg text-on-surface-variant" htmlFor="message">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        minLength={10}
                        rows={3}
                        value={form.message}
                        onChange={handleChange}
                        className="w-full bg-surface-container-highest border-none rounded-xl p-md focus:ring-2 focus:ring-primary transition-all text-body-md"
                        placeholder="Briefly describe your revenue goals…"
                      />
                      {errors.message && <p className="text-error text-label-md">{errors.message}</p>}
                    </div>

                    {serverError && <div className="sm:col-span-2 text-error text-label-md">{serverError}</div>}

                    <div className="sm:col-span-2 pt-sm">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full gold-gradient text-on-primary py-4 rounded-xl text-headline-md shadow-lg active:scale-95 transition-all disabled:opacity-60"
                      >
                        {submitting ? 'Submitting…' : 'Submit Access Request'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Closing cinematic CTA */}
      <section className="py-xl bg-surface-container-low border-t border-outline-variant/30">
        <Reveal className="max-w-4xl mx-auto px-margin text-center">
          <h2 className="text-display-lg mb-md text-on-background">
            Let's <span className="text-primary">Build</span> Your Pipeline
          </h2>
          <p className="text-body-lg text-on-surface-variant max-w-xl mx-auto mb-lg">
            Join the executives who no longer let a single opportunity slip through the cracks.
          </p>
          <a
            href="#access"
            className="inline-block gold-gradient text-on-primary px-8 py-4 rounded-xl text-label-lg shadow-lg hover:shadow-primary/30 transition-all"
          >
            Request Elite Access
          </a>
        </Reveal>
      </section>

      <footer className="bg-surface-dim border-t border-outline-variant/30">
        <div className="flex flex-col md:flex-row justify-between items-center px-margin py-xl max-w-7xl mx-auto w-full gap-sm">
          <div className="space-y-xs text-center md:text-left">
            <div className="text-label-lg uppercase tracking-widest text-primary">LeadDesk Mini</div>
            <p className="text-body-md text-secondary">© 2026 LeadDesk Mini. Executive CRM Excellence.</p>
          </div>
          <div className="flex items-center gap-lg">
            <Link to="/admin/login" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">
              Admin Login
            </Link>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-colors"
              aria-label="Back to top"
            >
              <span className="material-symbols-outlined text-[18px]">arrow_upward</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
