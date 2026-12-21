import { AnimatePresence, motion } from 'framer-motion';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import FieldShell from '@/components/form/FieldShell';
import { FloatingInput, FloatingSelect, FloatingTextarea } from '@/components/form/FloatingField';
import SuccessMessage from '@/components/form/SuccessMessage';
import {
  fieldOrder,
  validateAll,
  validateField,
  type ContactValues,
  type FieldErrors,
  type FieldName,
} from '@/components/form/validation';
import Icon from '@/components/ui/Icon';
import { site } from '@/config/site';
import { fr } from '@/content/fr';
import { products } from '@/data/products';

const OTHER = 'autre';

function emptyValues(species: string): ContactValues {
  return { name: '', company: '', email: '', phone: '', species, quantity: '', message: '', privacy: false };
}

function buildMailto(values: ContactValues): string {
  const { fields } = fr.form;
  const species = products.find((p) => p.slug === values.species)?.nameFr ?? fr.form.otherSpecies;
  const name = values.name.trim();
  const optional = (value: string) => value.trim() || '-';
  const body = [
    fr.form.mailIntro,
    '',
    values.message.trim(),
    '',
    '---',
    `${fields.name} : ${name}`,
    `${fields.company} : ${optional(values.company)}`,
    `${fields.email} : ${values.email.trim()}`,
    `${fields.phone} : ${optional(values.phone)}`,
    `${fields.species} : ${species}`,
    `${fields.quantity} : ${optional(values.quantity)}`,
  ].join('\r\n');
  const subject = fr.form.mailSubject(species, name);
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

interface ContactFormProps {
  initialSpecies?: string;
}

export default function ContactForm({ initialSpecies = '' }: ContactFormProps) {
  const validInitial = products.some((p) => p.slug === initialSpecies) ? initialSpecies : '';
  const [values, setValues] = useState<ContactValues>(() => emptyValues(validInitial));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [shakeSignal, setShakeSignal] = useState(0);
  const [sent, setSent] = useState(false);

  const update = <K extends FieldName>(name: K, value: ContactValues[K]) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) {
      setErrors((current) => ({ ...current, [name]: validateField(name, next) }));
    }
  };

  const onText = (name: Exclude<FieldName, 'privacy'>) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    update(name, event.target.value);

  const onBlur = (name: FieldName) => () => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, values) }));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validateAll(values);
    setErrors(found);
    setTouched(Object.fromEntries(fieldOrder.map((name) => [name, true])));
    const firstInvalid = fieldOrder.find((name) => found[name]);
    if (firstInvalid) {
      setShakeSignal((n) => n + 1);
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    window.location.href = buildMailto(values);
    setSent(true);
  };

  const reset = () => {
    setValues(emptyValues(''));
    setErrors({});
    setTouched({});
    setShakeSignal(0);
    setSent(false);
  };

  const shown = (name: FieldName) => (touched[name] ? errors[name] : undefined);

  return (
    <div>
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <SuccessMessage key="succes" onReset={reset} />
        ) : (
          <motion.form
            key="formulaire"
            noValidate
            onSubmit={onSubmit}
            className="grid gap-5 sm:grid-cols-2"
            exit={{ opacity: 0, y: -12 }}
          >
            <p className="text-sm text-ink-600 sm:col-span-2">{fr.form.requiredNote}</p>

            <FloatingInput
              id="contact-name"
              name="name"
              label={fr.form.fields.name}
              value={values.name}
              required
              autoComplete="name"
              maxLength={100}
              error={shown('name')}
              shakeSignal={shakeSignal}
              onChange={onText('name')}
              onBlur={onBlur('name')}
            />
            <FloatingInput
              id="contact-company"
              name="company"
              label={fr.form.fields.company}
              value={values.company}
              autoComplete="organization"
              maxLength={120}
              error={shown('company')}
              shakeSignal={shakeSignal}
              onChange={onText('company')}
              onBlur={onBlur('company')}
            />
            <FloatingInput
              id="contact-email"
              name="email"
              type="email"
              inputMode="email"
              label={fr.form.fields.email}
              value={values.email}
              required
              autoComplete="email"
              maxLength={254}
              error={shown('email')}
              shakeSignal={shakeSignal}
              onChange={onText('email')}
              onBlur={onBlur('email')}
            />
            <FloatingInput
              id="contact-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              label={fr.form.fields.phone}
              value={values.phone}
              autoComplete="tel"
              maxLength={20}
              error={shown('phone')}
              shakeSignal={shakeSignal}
              onChange={onText('phone')}
              onBlur={onBlur('phone')}
            />
            <FloatingSelect
              id="contact-species"
              name="species"
              label={fr.form.fields.species}
              value={values.species}
              required
              error={shown('species')}
              shakeSignal={shakeSignal}
              onChange={onText('species')}
              onBlur={onBlur('species')}
            >
              <option value="" disabled hidden />
              {products.map((product) => (
                <option key={product.slug} value={product.slug}>
                  {product.nameFr}
                </option>
              ))}
              <option value={OTHER}>{fr.form.otherSpecies}</option>
            </FloatingSelect>
            <FloatingInput
              id="contact-quantity"
              name="quantity"
              label={fr.form.fields.quantity}
              value={values.quantity}
              maxLength={60}
              error={shown('quantity')}
              shakeSignal={shakeSignal}
              onChange={onText('quantity')}
              onBlur={onBlur('quantity')}
            />
            <FloatingTextarea
              id="contact-message"
              name="message"
              label={fr.form.fields.message}
              value={values.message}
              required
              maxLength={2000}
              className="sm:col-span-2"
              error={shown('message')}
              shakeSignal={shakeSignal}
              onChange={onText('message')}
              onBlur={onBlur('message')}
            />

            <FieldShell
              errorId="contact-privacy-erreur"
              error={shown('privacy')}
              shakeSignal={shakeSignal}
              className="sm:col-span-2"
            >
              <label htmlFor="contact-privacy" className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-700">
                <span className="relative mt-0.5 inline-flex shrink-0">
                  <input
                    id="contact-privacy"
                    name="privacy"
                    type="checkbox"
                    checked={values.privacy}
                    required
                    aria-required
                    aria-invalid={Boolean(shown('privacy'))}
                    aria-describedby={shown('privacy') ? 'contact-privacy-erreur' : undefined}
                    onChange={(event) => update('privacy', event.target.checked)}
                    onBlur={onBlur('privacy')}
                    className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border-2 border-sand-400 bg-white transition-colors checked:border-ocean-600 checked:bg-ocean-600"
                  />
                  <Icon
                    name="check"
                    size={14}
                    strokeWidth={3}
                    className="pointer-events-none absolute left-[3px] top-[3px] text-white opacity-0 transition-opacity peer-checked:opacity-100"
                  />
                </span>
                <span>
                  {fr.form.fields.privacy}
                  <span aria-hidden="true" className="text-red-700">
                    {' *'}
                  </span>
                </span>
              </label>
            </FieldShell>

            <div className="sm:col-span-2">
              <button
                type="submit"
                aria-describedby="contact-submit-aide"
                className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-sun-500 px-8 py-3 font-semibold text-ink-900 shadow-glow-sun transition-colors hover:bg-sun-400 sm:w-auto"
              >
                <Icon name="mail" size={18} />
                {fr.form.submit}
                <Icon name="arrow-right" size={18} className="transition-transform group-hover:translate-x-1" />
              </button>
              <p id="contact-submit-aide" className="mt-3 text-sm text-ink-600">
                {fr.form.submitHint}
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
