'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Send, CheckCircle, AlertCircle, Phone, Mail } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';
import { Button } from '@/components/ui-custom/Button';
import { cn } from '@/lib/utils';
import { sendContactEmail, type ContactPayload, type SendResult } from '@/lib/emailService';

type FieldName = keyof ContactPayload;
type Errors = Partial<Record<FieldName, string>>;
type FailureReason = Extract<SendResult, { success: false }>['reason'];
type Status = 'idle' | 'submitting' | 'success' | 'error';

const EMPTY_FORM: ContactPayload = {
  nom: '',
  telephone: '',
  email: '',
  prestation: '',
  ville: '',
  message: '',
};

const FIELD_ORDER: FieldName[] = ['nom', 'telephone', 'email', 'prestation', 'ville', 'message'];

const MAX_LENGTH = { nom: 100, telephone: 20, email: 254, ville: 100, message: 2000 } as const;
const MESSAGE_MIN_LENGTH = 10;

// Un robot remplit le formulaire en moins d'une seconde ; un humain met plus longtemps,
// ne serait-ce que pour rédiger le message.
const MIN_FILL_TIME_MS = 3000;

const PHONE_PATTERN = /^(?:(?:\+|00)33\s?(?:\(0\)\s?)?|0)[1-9](?:[\s.-]?\d{2}){4}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const PRESTATIONS = [...siteConfig.services.map((service) => service.title), 'Autre'];

const phoneHref = `tel:${siteConfig.phone.replace(/\s/g, '')}`;

function validateField(name: FieldName, rawValue: string): string | undefined {
  const value = rawValue.trim();

  switch (name) {
    case 'nom':
      if (value.length < 2) return 'Indiquez votre nom.';
      return undefined;
    case 'telephone':
      if (!value) return 'Indiquez votre numéro de téléphone.';
      if (!PHONE_PATTERN.test(value)) return 'Numéro invalide. Exemple : 06 12 34 56 78';
      return undefined;
    case 'email':
      if (!value) return 'Indiquez votre adresse email.';
      if (!EMAIL_PATTERN.test(value)) return 'Adresse email invalide. Exemple : jean.dupont@email.com';
      return undefined;
    case 'prestation':
      if (!value) return 'Choisissez une prestation.';
      return undefined;
    case 'ville':
      if (!value) return 'Indiquez la ville du chantier.';
      return undefined;
    case 'message':
      if (value.length < MESSAGE_MIN_LENGTH) {
        return `Décrivez votre projet en quelques mots (${MESSAGE_MIN_LENGTH} caractères minimum).`;
      }
      return undefined;
  }
}

function validate(data: ContactPayload): Errors {
  const errors: Errors = {};
  for (const name of FIELD_ORDER) {
    const error = validateField(name, data[name]);
    if (error) errors[name] = error;
  }
  return errors;
}

function buildMailtoHref(data: ContactPayload): string {
  const subject = `Demande de devis${data.prestation ? ` - ${data.prestation}` : ''}`;
  const body = [
    `Nom : ${data.nom}`,
    `Téléphone : ${data.telephone}`,
    `Email : ${data.email}`,
    `Prestation : ${data.prestation}`,
    `Ville : ${data.ville}`,
    '',
    'Message :',
    data.message,
  ].join('\n');

  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function inputClassName(hasError: boolean, extra?: string) {
  return cn(
    'w-full px-4 py-3 rounded-lg border-2 bg-white transition-colors focus:outline-none focus:ring-2',
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
      : 'border-cream-300 focus:border-forest-500 focus:ring-forest-200',
    extra
  );
}

function FieldError({ name, error }: { name: FieldName; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${name}-error`} className="mt-2 text-sm font-medium text-red-700">
      {error}
    </p>
  );
}

export function ContactForm() {
  const [formData, setFormData] = useState<ContactPayload>(EMPTY_FORM);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [failureReason, setFailureReason] = useState<FailureReason | null>(null);

  const startedAt = useRef<number>(Date.now());
  const honeypotRef = useRef<HTMLInputElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === 'success') successHeadingRef.current?.focus();
  }, [status]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const name = e.target.name as FieldName;
    const { value } = e.target;

    setFormData((previous) => ({ ...previous, [name]: value }));

    // Une fois une erreur affichée, on la met à jour en direct pour confirmer la correction.
    if (errors[name]) {
      setErrors((previous) => ({ ...previous, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const name = e.target.name as FieldName;
    if (!e.target.value) return; // pas d'erreur sur un champ simplement traversé
    setErrors((previous) => ({ ...previous, [name]: validateField(name, e.target.value) }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const trimmed = Object.fromEntries(
      FIELD_ORDER.map((name) => [name, formData[name].trim()])
    ) as unknown as ContactPayload;

    const foundErrors = validate(trimmed);
    setErrors(foundErrors);

    const firstInvalid = FIELD_ORDER.find((name) => foundErrors[name]);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    // Anti-spam : champ piège rempli ou envoi instantané → on affiche un succès sans rien envoyer.
    const isBot =
      Boolean(honeypotRef.current?.value) || Date.now() - startedAt.current < MIN_FILL_TIME_MS;
    if (isBot) {
      setStatus('success');
      setFormData(EMPTY_FORM);
      return;
    }

    setStatus('submitting');
    setFailureReason(null);

    const result = await sendContactEmail(trimmed);

    if (result.success) {
      setStatus('success');
      setFormData(EMPTY_FORM);
    } else {
      setStatus('error');
      setFailureReason(result.reason);
    }
  };

  const resetForm = () => {
    setStatus('idle');
    setFailureReason(null);
    setErrors({});
    startedAt.current = Date.now();
  };

  const fieldProps = (name: FieldName) => ({
    id: name,
    name,
    value: formData[name],
    onChange: handleChange,
    onBlur: handleBlur,
    required: true,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });

  const isSubmitting = status === 'submitting';

  return (
    <div className="bg-cream-50 rounded-xl p-6 md:p-8 border-2 border-cream-200 shadow-lg">
      {status === 'success' ? (
        <div className="text-center py-8 space-y-5">
          <CheckCircle className="w-16 h-16 text-forest-600 mx-auto" aria-hidden="true" />
          <h2
            ref={successHeadingRef}
            tabIndex={-1}
            className="text-2xl font-bold text-forest-900 focus:outline-none"
          >
            Demande envoyée, merci !
          </h2>
          <p className="text-forest-700">
            Nous avons bien reçu votre demande de devis et revenons vers vous sous 24 à 48 h.
          </p>
          <p className="text-forest-700">
            Besoin urgent ? Appelez-nous au{' '}
            <a href={phoneHref} className="font-semibold text-forest-600 underline hover:text-forest-700">
              {siteConfig.phone.trim()}
            </a>
            .
          </p>
          <Button variant="secondary" onClick={resetForm}>
            Envoyer une autre demande
          </Button>
        </div>
      ) : (
        <>
          <h2 className="text-2xl font-bold text-forest-900 mb-6">Demander un devis gratuit</h2>

          <form onSubmit={handleSubmit} noValidate className="relative space-y-5">
            <p className="text-sm text-forest-600">Tous les champs sont obligatoires.</p>

            <div>
              <label htmlFor="nom" className="block text-forest-900 font-medium mb-2">
                Nom complet
              </label>
              <input
                {...fieldProps('nom')}
                type="text"
                autoComplete="name"
                maxLength={MAX_LENGTH.nom}
                className={inputClassName(Boolean(errors.nom))}
                placeholder="Jean Dupont"
              />
              <FieldError name="nom" error={errors.nom} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="telephone" className="block text-forest-900 font-medium mb-2">
                  Téléphone
                </label>
                <input
                  {...fieldProps('telephone')}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  maxLength={MAX_LENGTH.telephone}
                  className={inputClassName(Boolean(errors.telephone))}
                  placeholder="06 12 34 56 78"
                />
                <FieldError name="telephone" error={errors.telephone} />
              </div>

              <div>
                <label htmlFor="email" className="block text-forest-900 font-medium mb-2">
                  Email
                </label>
                <input
                  {...fieldProps('email')}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  maxLength={MAX_LENGTH.email}
                  className={inputClassName(Boolean(errors.email))}
                  placeholder="jean.dupont@email.com"
                />
                <FieldError name="email" error={errors.email} />
              </div>
            </div>

            <div>
              <label htmlFor="prestation" className="block text-forest-900 font-medium mb-2">
                Prestation souhaitée
              </label>
              <select {...fieldProps('prestation')} className={inputClassName(Boolean(errors.prestation))}>
                <option value="">Sélectionnez une prestation</option>
                {PRESTATIONS.map((prestation) => (
                  <option key={prestation} value={prestation}>
                    {prestation}
                  </option>
                ))}
              </select>
              <FieldError name="prestation" error={errors.prestation} />
            </div>

            <div>
              <label htmlFor="ville" className="block text-forest-900 font-medium mb-2">
                Ville du chantier
              </label>
              <input
                {...fieldProps('ville')}
                type="text"
                autoComplete="address-level2"
                maxLength={MAX_LENGTH.ville}
                className={inputClassName(Boolean(errors.ville))}
                placeholder="Versailles"
              />
              <FieldError name="ville" error={errors.ville} />
            </div>

            <div>
              <label htmlFor="message" className="block text-forest-900 font-medium mb-2">
                Votre message
              </label>
              <textarea
                {...fieldProps('message')}
                rows={5}
                maxLength={MAX_LENGTH.message}
                className={inputClassName(Boolean(errors.message), 'resize-none')}
                placeholder="Décrivez votre projet : type de travaux, surface, accès, délais souhaités…"
              />
              <div className="flex justify-between gap-4">
                <FieldError name="message" error={errors.message} />
                <p className="mt-2 ml-auto text-xs text-forest-600" aria-hidden="true">
                  {formData.message.length}/{MAX_LENGTH.message}
                </p>
              </div>
            </div>

            {/* Champ piège : invisible pour les humains, rempli par les robots. */}
            <div aria-hidden="true" className="absolute -left-[9999px] top-0 w-px h-px overflow-hidden">
              <label htmlFor="website">Ne pas remplir ce champ</label>
              <input ref={honeypotRef} type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
            </div>

            {status === 'error' && (
              <div
                role="alert"
                className="flex items-start gap-3 p-4 bg-red-50 border-2 border-red-200 rounded-lg text-red-800"
              >
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm space-y-2">
                  {failureReason === 'rate_limited' ? (
                    <p className="font-medium">
                      Vous venez d&apos;envoyer une demande. Patientez une trentaine de secondes avant de réessayer.
                    </p>
                  ) : (
                    <>
                      <p className="font-medium">
                        L&apos;envoi n&apos;a pas abouti. Vos informations sont conservées : réessayez, ou
                        contactez-nous directement.
                      </p>
                      <div className="flex flex-wrap gap-x-5 gap-y-2">
                        <a href={phoneHref} className="inline-flex items-center gap-1.5 font-semibold underline">
                          <Phone className="w-4 h-4" aria-hidden="true" />
                          {siteConfig.phone.trim()}
                        </a>
                        <a
                          href={buildMailtoHref(formData)}
                          className="inline-flex items-center gap-1.5 font-semibold underline"
                        >
                          <Mail className="w-4 h-4" aria-hidden="true" />
                          Envoyer par email
                        </a>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <span
                    className="w-5 h-5 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin"
                    aria-hidden="true"
                  />
                  Envoi en cours…
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2" aria-hidden="true" />
                  Envoyer ma demande
                </>
              )}
            </Button>

            <p className="text-xs leading-relaxed text-forest-600">
              Les informations saisies servent uniquement à traiter votre demande de devis. Elles nous
              sont transmises par email via notre prestataire EmailJS et ne sont ni revendues, ni
              utilisées à des fins publicitaires. Pour en savoir plus et exercer vos droits, consultez
              nos{' '}
              <Link href="/mentions-legales#donnees-personnelles" className="underline hover:text-forest-800">
                mentions légales et notre politique de confidentialité
              </Link>
              .
            </p>
          </form>
        </>
      )}
    </div>
  );
}
