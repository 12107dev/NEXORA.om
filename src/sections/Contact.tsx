import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowRight, Check, CheckCircle2, Clock, Copy, Instagram, Loader2, Mail, MapPin, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { site } from '../config/site';
import { Button } from '../components/ui/Button';
import { Reveal, motionEase } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { getServices } from '../data/services';
import { useLanguage } from '../i18n/language';
import type { UI } from '../i18n/ui';
import { track } from '../lib/analytics';
import { cn } from '../lib/cn';
import { INQUIRY_EVENT, type InquiryPrefill } from '../lib/inquiry';

/**
 * HOW SUBMISSION WORKS
 * --------------------
 * This site has no backend. On a valid submit the form composes an email
 * (mailto:) in the visitor's own email app, addressed to `site.email`, and
 * tells them clearly that they need to press send. A "copy" fallback covers
 * visitors without a configured mail client.
 *
 * To use a real backend later (e.g. a serverless function, Formspree or
 * Web3Forms), replace `deliver()` below with a `fetch` POST and keep the
 * same success / error states.
 *
 * Select values are stored as language-neutral keys (service id, option
 * index) so a half-filled form survives a language switch.
 */

const MAX_DESC = 1500;

type Fields = {
  name: string;
  email: string;
  company: string;
  service: string; // service id or 'custom'
  budget: string; // option index
  timeline: string; // option index
  description: string;
};
type Errors = Partial<Record<keyof Fields, string>>;
type Status = 'idle' | 'submitting' | 'success' | 'error';
type C = UI['contact'];

const empty: Fields = { name: '', email: '', company: '', service: '', budget: '', timeline: '', description: '' };

function validate(f: Fields, c: C): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = c.errors.name;
  if (!f.email.trim()) e.email = c.errors.emailEmpty;
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = c.errors.emailInvalid;
  if (!f.service) e.service = c.errors.service;
  if (!f.budget) e.budget = c.errors.budget;
  if (!f.timeline) e.timeline = c.errors.timeline;
  if (f.description.trim().length < 20) e.description = c.errors.descShort;
  else if (f.description.length > MAX_DESC) e.description = c.errors.descLong(MAX_DESC);
  return e;
}

function Field({
  id,
  label,
  error,
  optional,
  children,
  hint,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: string;
  hint?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between text-sm font-medium text-fg">
        {label}
        {optional ? <span className="text-xs font-normal text-muted">{optional}</span> : hint}
      </label>
      <div className="mt-2">{children}</div>
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-1.5 overflow-hidden pt-2 text-xs text-red-400"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Contact() {
  const { t, lang } = useLanguage();
  const c = t.contact;
  const services = getServices(lang);

  const [f, setF] = useState<Fields>(empty);
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);
  const [highlight, setHighlight] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // Errors are derived, so they re-translate instantly when the language changes.
  const errors = validate(f, c);

  const serviceLabel = (id: string) =>
    id === 'custom' ? c.customOption : services.find((s) => s.id === id)?.title ?? id;

  const compose = () => {
    const subject = `${c.mail.subject} — ${serviceLabel(f.service)}${f.company ? ` — ${f.company}` : ''}`;
    const body = [
      `${c.labels.name}: ${f.name}`,
      `${c.labels.email}: ${f.email}`,
      `${c.labels.company}: ${f.company || '—'}`,
      `${c.labels.service}: ${serviceLabel(f.service)}`,
      `${c.labels.budget}: ${c.budgets[Number(f.budget)] ?? ''}`,
      `${c.labels.timeline}: ${c.timelines[Number(f.timeline)] ?? ''}`,
      '',
      `${c.mail.descLabel}:`,
      f.description.trim(),
    ].join('\n');
    return { subject, body };
  };

  const deliver = () => {
    const { subject, body } = compose();
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  // Prefill from CTAs elsewhere on the page.
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const d = (e as CustomEvent<InquiryPrefill>).detail || {};
      setStatus('idle');
      setF((cur) => ({
        ...cur,
        service: d.service ?? cur.service,
        budget: d.budget ?? cur.budget,
        description: d.message && !cur.description ? `${d.message} ` : cur.description,
      }));
      setHighlight(true);
      setTimeout(() => setHighlight(false), 1600);
    };
    window.addEventListener(INQUIRY_EVENT, onPrefill);
    return () => window.removeEventListener(INQUIRY_EVENT, onPrefill);
  }, []);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => setF((cur) => ({ ...cur, [k]: e.target.value }));
  const blur = (k: keyof Fields) => () => setTouched((tch) => ({ ...tch, [k]: true }));
  const err = (k: keyof Fields) => (touched[k] || status === 'error' ? errors[k] : undefined);
  const aria = (k: keyof Fields) => ({
    'aria-invalid': !!err(k) || undefined,
    'aria-describedby': err(k) ? `f-${k}-error` : undefined,
  });

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (Object.keys(errors).length) {
      setStatus('error');
      track('inquiry_validation_error');
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus('submitting');
    await new Promise((r) => setTimeout(r, 700)); // brief, honest "preparing" state
    deliver();
    track('inquiry_email_prepared', { service: f.service, lang });
    setStatus('success');
    requestAnimationFrame(() => successRef.current?.focus());
  };

  const copy = async () => {
    const { subject, body } = compose();
    const text = `${c.mail.to}: ${site.email}\n${c.mail.subjectLabel}: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const reset = () => {
    setF(empty);
    setTouched({});
    setStatus('idle');
  };

  const errorList = Object.keys(errors) as Array<keyof Fields>;
  const infoIcon = 'grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line/10 bg-surface/50 text-accent';

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-24 md:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 bottom-0 h-[36rem] w-[36rem] animate-drift rounded-full bg-accent/[0.12] blur-[140px]" />
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_20%_70%,black,transparent)]" />
      </div>

      <div className="container relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading
            id="contact-title"
            eyebrow={c.eyebrow}
            title={<>{c.title} <span className="text-gradient">{c.titleAccent}</span></>}
            intro={c.intro}
          />
          <Reveal delay={0.1}>
            <ul className="mt-10 space-y-5 text-sm">
              <li className="flex items-start gap-4">
                <span className={infoIcon}><Mail className="h-4 w-4" /></span>
                <span>
                  <span className="block text-muted">{c.emailDirect}</span>
                  <a href={`mailto:${site.email}`} dir="ltr" className="text-base text-fg underline-offset-4 hover:underline">{site.email}</a>
                </span>
              </li>
              <li className="flex items-start gap-4">
                <span className={infoIcon}><MapPin className="h-4 w-4" /></span>
                <span>
                  <span className="block text-muted">{c.studio}</span>
                  <span className="text-base text-fg">{t.brand.location}</span>
                </span>
              </li>
              <li className="flex items-start gap-4">
                <span className={infoIcon}><Clock className="h-4 w-4" /></span>
                <span>
                  <span className="block text-muted">{c.responseLabel}</span>
                  <span className="text-base text-fg">{c.responseValue(t.brand.responseTime)}</span>
                </span>
              </li>
              <li className="flex items-start gap-4">
                <span className={infoIcon}><Instagram className="h-4 w-4" /></span>
                <span>
                  <span className="block text-muted">{c.follow}</span>
                  <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" dir="ltr" className="text-base text-fg underline-offset-4 hover:underline">
                    {site.instagram.handle}
                  </a>
                </span>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <div
            className={cn(
              'relative rounded-2xl border bg-elev/70 p-6 shadow-card backdrop-blur-xl transition-[border-color,box-shadow] duration-700 sm:p-10',
              highlight ? 'border-accent/60 shadow-glow' : 'border-line/[0.08]',
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              {status === 'success' ? (
                <motion.div
                  key="success"
                  ref={successRef}
                  tabIndex={-1}
                  role="status"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: motionEase }}
                  className="py-6 outline-none"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-accent/15 text-accent">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold">{c.successTitle}</h3>
                  <p className="mt-3 leading-relaxed text-muted">
                    {c.successA} <span dir="ltr" className="text-fg">{site.email}</span>. <strong className="font-medium text-fg">{c.successB}</strong>{' '}
                    {c.successC}
                  </p>
                  <p className="mt-4 text-sm text-muted">{c.successFallback(site.email)}</p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Button onClick={copy} variant="secondary">
                      {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
                      {copied ? c.copied : c.copy}
                    </Button>
                    <Button onClick={deliver} variant="secondary">
                      <Mail className="h-4 w-4" /> {c.openAgain}
                    </Button>
                    <Button onClick={reset} variant="ghost">
                      <RotateCcw className="h-4 w-4" /> {c.newInquiry}
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  aria-labelledby="form-title"
                  className="space-y-5"
                >
                  <div>
                    <h3 id="form-title" className="text-xl font-semibold">{c.formTitle}</h3>
                    <p className="mt-1 text-sm text-muted">{c.required}</p>
                  </div>

                  {status === 'error' && errorList.length > 0 && (
                    <div
                      ref={summaryRef}
                      tabIndex={-1}
                      role="alert"
                      className="rounded-lg border border-red-500/30 bg-red-500/[0.08] p-4 text-sm outline-none"
                    >
                      <p className="flex items-center gap-2 font-medium text-red-400">
                        <AlertCircle className="h-4 w-4 shrink-0" /> {c.errors.summary(errorList.length)}
                      </p>
                      <ul className="mt-2 list-inside list-disc space-y-0.5 text-red-300/90">
                        {errorList.map((k) => (
                          <li key={k}>
                            <a href={`#f-${k}`} onClick={(e) => { e.preventDefault(); document.getElementById(`f-${k}`)?.focus(); }} className="underline-offset-2 hover:underline">
                              {c.labels[k]}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="f-name" label={c.labels.name} error={err('name')}>
                      <input id="f-name" className="field" autoComplete="name" value={f.name} onChange={set('name')} onBlur={blur('name')} placeholder={c.placeholders.name} {...aria('name')} />
                    </Field>
                    <Field id="f-email" label={c.labels.email} error={err('email')}>
                      <input id="f-email" type="email" dir="ltr" className="field rtl:text-right" autoComplete="email" inputMode="email" value={f.email} onChange={set('email')} onBlur={blur('email')} placeholder={c.placeholders.email} {...aria('email')} />
                    </Field>
                  </div>

                  <Field id="f-company" label={c.labels.company} optional={c.optional}>
                    <input id="f-company" className="field" autoComplete="organization" value={f.company} onChange={set('company')} placeholder={c.placeholders.company} />
                  </Field>

                  <Field id="f-service" label={c.labels.service} error={err('service')}>
                    <select id="f-service" className="field field-select" value={f.service} onChange={set('service')} onBlur={blur('service')} {...aria('service')}>
                      <option value="">{c.placeholders.service}</option>
                      {services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
                      <option value="custom">{c.customOption}</option>
                    </select>
                  </Field>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="f-budget" label={c.labels.budget} error={err('budget')}>
                      <select id="f-budget" className="field field-select" value={f.budget} onChange={set('budget')} onBlur={blur('budget')} {...aria('budget')}>
                        <option value="">{c.placeholders.budget}</option>
                        {c.budgets.map((b, i) => <option key={i} value={String(i)}>{b}</option>)}
                      </select>
                    </Field>
                    <Field id="f-timeline" label={c.labels.timeline} error={err('timeline')}>
                      <select id="f-timeline" className="field field-select" value={f.timeline} onChange={set('timeline')} onBlur={blur('timeline')} {...aria('timeline')}>
                        <option value="">{c.placeholders.timeline}</option>
                        {c.timelines.map((tl, i) => <option key={i} value={String(i)}>{tl}</option>)}
                      </select>
                    </Field>
                  </div>

                  <Field
                    id="f-description"
                    label={c.labels.description}
                    error={err('description')}
                    hint={<span className={cn('text-xs font-normal', f.description.length > MAX_DESC ? 'text-red-400' : 'text-muted')}>{f.description.length}/{MAX_DESC}</span>}
                  >
                    <textarea id="f-description" rows={5} className="field resize-y" value={f.description} onChange={set('description')} onBlur={blur('description')} placeholder={c.placeholders.description} {...aria('description')} />
                  </Field>

                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="flex max-w-xs items-start gap-2 text-xs leading-relaxed text-muted">
                      <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      {c.note}
                    </p>
                    <Button type="submit" size="lg" disabled={status === 'submitting'} className="sm:min-w-[13rem]">
                      {status === 'submitting' ? (
                        <><Loader2 className="h-4 w-4 animate-spin" /> {c.preparing}</>
                      ) : (
                        <>{c.submit} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></>
                      )}
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
