import { fr } from '@/content/fr';

export interface ContactValues {
  name: string;
  company: string;
  email: string;
  phone: string;
  species: string;
  quantity: string;
  message: string;
  privacy: boolean;
  website: string;
}

export type FieldName = Exclude<keyof ContactValues, 'website'>;
export type FieldErrors = Partial<Record<FieldName, string>>;

export const fieldOrder: FieldName[] = ['name', 'company', 'email', 'phone', 'species', 'quantity', 'message', 'privacy'];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+0-9 ().-]{6,20}$/;

export function validateField(name: FieldName, values: ContactValues): string | undefined {
  const e = fr.form.errors;
  switch (name) {
    case 'name': {
      const v = values.name.trim();
      if (!v) return e.nameRequired;
      if (v.length < 2 || v.length > 100) return e.nameLength;
      return undefined;
    }
    case 'company':
      return values.company.trim().length > 120 ? e.companyLength : undefined;
    case 'email': {
      const v = values.email.trim();
      if (!v) return e.emailRequired;
      return EMAIL_PATTERN.test(v) && v.length <= 254 ? undefined : e.emailInvalid;
    }
    case 'phone': {
      const v = values.phone.trim();
      return v && !PHONE_PATTERN.test(v) ? e.phoneInvalid : undefined;
    }
    case 'species':
      return values.species ? undefined : e.speciesRequired;
    case 'quantity':
      return values.quantity.trim().length > 60 ? e.quantityLength : undefined;
    case 'message': {
      const v = values.message.trim();
      if (!v) return e.messageRequired;
      return v.length < 10 || v.length > 2000 ? e.messageLength : undefined;
    }
    case 'privacy':
      return values.privacy ? undefined : e.privacyRequired;
    default:
      return undefined;
  }
}

export function validateAll(values: ContactValues): FieldErrors {
  const errors: FieldErrors = {};
  fieldOrder.forEach((name) => {
    const error = validateField(name, values);
    if (error) errors[name] = error;
  });
  return errors;
}

export interface ContactResponse {
  success: boolean;
  message: string;
}

export function isContactResponse(value: unknown): value is ContactResponse {
  return (
    typeof value === 'object' &&
    value !== null &&
    'success' in value &&
    typeof value.success === 'boolean' &&
    'message' in value &&
    typeof value.message === 'string'
  );
}
