import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';

export interface ContactPayload {
  nom: string;
  telephone: string;
  email: string;
  prestation: string;
  ville: string;
  message: string;
}

export type SendResult =
  | { success: true }
  | { success: false; reason: 'not_configured' | 'rate_limited' | 'send_failed' };

// Les variables NEXT_PUBLIC_* sont injectées au moment du build :
// elles doivent être référencées littéralement et définies sur Netlify.
const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? '';
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? '';
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? '';

const isPlaceholder = (value: string) => value === '' || value.startsWith('your_');

export const isEmailConfigured =
  !isPlaceholder(SERVICE_ID) && !isPlaceholder(TEMPLATE_ID) && !isPlaceholder(PUBLIC_KEY);

export async function sendContactEmail(data: ContactPayload): Promise<SendResult> {
  if (!isEmailConfigured) {
    console.error(
      'EmailJS non configuré : renseignez NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID et NEXT_PUBLIC_EMAILJS_PUBLIC_KEY.'
    );
    return { success: false, reason: 'not_configured' };
  }

  // Le destinataire n'est PAS transmis ici : il doit être fixé dans le template
  // EmailJS, sinon n'importe qui pourrait utiliser la clé publique pour écrire
  // à l'adresse de son choix.
  const templateParams = {
    from_name: data.nom,
    from_email: data.email,
    reply_to: data.email,
    from_phone: data.telephone,
    prestation: data.prestation,
    ville: data.ville,
    message: data.message,
  };

  try {
    await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, {
      publicKey: PUBLIC_KEY,
      blockHeadless: true,
      limitRate: { id: 'contact-form', throttle: 30_000 },
    });
    return { success: true };
  } catch (error) {
    if (error instanceof EmailJSResponseStatus && error.status === 429) {
      return { success: false, reason: 'rate_limited' };
    }
    console.error("Erreur lors de l'envoi de l'email :", error);
    return { success: false, reason: 'send_failed' };
  }
}
