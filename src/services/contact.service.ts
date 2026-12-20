import { isConfiguredValue, siteConfig } from '../config/site.config';
import type {
  ContactPayload,
  ContactSubmitResult,
  ContactValidationErrors,
} from '../types/portfolio.types';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactPayload(
  payload: ContactPayload,
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  const name = payload.name.trim();
  if (!name) {
    errors.name = 'required';
  } else if (name.length < 2) {
    errors.name = 'minLength';
  }

  const email = payload.email.trim();
  if (!email) {
    errors.email = 'required';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'invalid';
  }

  const subject = payload.subject.trim();
  if (!subject) {
    errors.subject = 'required';
  } else if (subject.length < 3) {
    errors.subject = 'minLength';
  }

  const message = payload.message.trim();
  if (!message) {
    errors.message = 'required';
  } else if (message.length < 10) {
    errors.message = 'minLength';
  }

  return errors;
}

export async function submitContactForm(
  payload: ContactPayload,
): Promise<ContactSubmitResult> {
  // Honeypot anti-spam trap: silently accept without hitting any endpoint
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return { ok: true, mode: 'blocked' };
  }

  const validationErrors = validateContactPayload(payload);
  if (Object.keys(validationErrors).length > 0) {
    return { ok: false, mode: 'fallback', errorCode: 'validation' };
  }

  const endpoint = siteConfig.contactEndpoint.trim();
  if (!isConfiguredValue(endpoint)) {
    return { ok: false, mode: 'fallback' };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name.trim(),
        email: payload.email.trim(),
        subject: payload.subject.trim(),
        message: payload.message.trim(),
        source: siteConfig.brandName,
      }),
    });

    if (!response.ok) {
      return { ok: false, mode: 'endpoint', errorCode: 'server' };
    }

    return { ok: true, mode: 'endpoint' };
  } catch {
    return { ok: false, mode: 'endpoint', errorCode: 'network' };
  }
}

export function buildMailtoHref(payload: ContactPayload): string {
  const email = isConfiguredValue(siteConfig.email) ? siteConfig.email : '';
  const subject = encodeURIComponent(payload.subject.trim());
  const body = encodeURIComponent(
    `${payload.name.trim()} (${payload.email.trim()})\n\n${payload.message.trim()}`,
  );
  return `mailto:${email}?subject=${subject}&body=${body}`;
}

export function buildWhatsAppHref(payload: ContactPayload): string {
  const digits = siteConfig.whatsappNumber.replace(/[^\d]/g, '');
  const text = encodeURIComponent(
    `مرحباً مصطفى (${siteConfig.brandName})،\nالاسم: ${payload.name.trim()}\nالبريد: ${payload.email.trim()}\nالموضوع: ${payload.subject.trim()}\n\n${payload.message.trim()}`,
  );
  return `https://wa.me/${digits}?text=${text}`;
}
