import { type FormEvent, useId, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/site';

interface FormValues {
  name: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
}

const initialValues: FormValues = {
  name: '',
  phone: '',
  checkIn: '',
  checkOut: '',
  guests: 2,
  message: '',
};

function getLocalTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isValidIndianPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  let localTen = digits;
  if (digits.length === 12 && digits.startsWith('91')) {
    localTen = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    localTen = digits.slice(1);
  }
  return /^[6-9]\d{9}$/.test(localTen);
}

export function ContactForm() {
  const formId = useId();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});

  const todayIso = getLocalTodayIso();

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }

    if (!isValidIndianPhone(data.phone)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }

    if (!data.checkIn) {
      nextErrors.checkIn = 'Choose a check-in date.';
    } else if (data.checkIn < todayIso) {
      nextErrors.checkIn = 'Check-in cannot be before today.';
    }

    if (!data.checkOut) {
      nextErrors.checkOut = 'Choose a check-out date.';
    } else if (data.checkIn && data.checkOut <= data.checkIn) {
      nextErrors.checkOut = 'Check-out must be after check-in.';
    }

    if (data.guests < 1 || data.guests > 10) {
      nextErrors.guests = 'Select between 1 and 10 guests.';
    }

    return nextErrors;
  };

  const composeWhatsAppText = (data: FormValues): string => {
    const trimmedMsg = data.message.trim();
    const parts = [
      `Hi Samco Residency, I'm ${data.name.trim()}.`,
      `I'd like to enquire about ${data.checkIn} to ${data.checkOut} for ${data.guests} guests.`,
    ];
    if (trimmedMsg) {
      parts.push(trimmedMsg);
    }
    parts.push(`My number: ${data.phone.trim()}.`);
    return parts.join(' ');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const waUrl = buildWhatsAppUrl(composeWhatsAppText(values), 0);
    const anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6"
      aria-describedby={`${formId}-notice`}
    >
      {/* Name & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor={`${formId}-name`}
            className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6F8F7A] mb-2 pl-1"
          >
            Name
          </label>
          <input
            id={`${formId}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            value={values.name}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, name: e.target.value }));
              if (errors.name) {
                setErrors((prev) => ({ ...prev, name: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${formId}-name-err` : undefined}
            className="soft-input"
            placeholder="Your full name"
          />
          {errors.name && (
            <p
              id={`${formId}-name-err`}
              role="alert"
              className="mt-2 pl-1 text-xs font-medium text-[#B0564B]"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${formId}-phone`}
            className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6F8F7A] mb-2 pl-1"
          >
            Phone
          </label>
          <input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, phone: e.target.value }));
              if (errors.phone) {
                setErrors((prev) => ({ ...prev, phone: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${formId}-phone-err` : undefined}
            className="soft-input"
            placeholder="10-digit mobile number"
          />
          {errors.phone && (
            <p
              id={`${formId}-phone-err`}
              role="alert"
              className="mt-2 pl-1 text-xs font-medium text-[#B0564B]"
            >
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      {/* Check-in, Check-out & Guests stepper */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label
            htmlFor={`${formId}-checkin`}
            className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6F8F7A] mb-2 pl-1"
          >
            Check-in
          </label>
          <input
            id={`${formId}-checkin`}
            name="checkIn"
            type="date"
            required
            min={todayIso}
            value={values.checkIn}
            onChange={(e) => {
              const val = e.target.value;
              setValues((prev) => ({ ...prev, checkIn: val }));
              if (errors.checkIn) {
                setErrors((prev) => ({ ...prev, checkIn: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.checkIn)}
            aria-describedby={
              errors.checkIn ? `${formId}-checkin-err` : undefined
            }
            className="soft-input appearance-none tabular-nums"
          />
          {errors.checkIn && (
            <p
              id={`${formId}-checkin-err`}
              role="alert"
              className="mt-2 pl-1 text-xs font-medium text-[#B0564B]"
            >
              {errors.checkIn}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${formId}-checkout`}
            className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6F8F7A] mb-2 pl-1"
          >
            Check-out
          </label>
          <input
            id={`${formId}-checkout`}
            name="checkOut"
            type="date"
            required
            min={values.checkIn || todayIso}
            value={values.checkOut}
            onChange={(e) => {
              const val = e.target.value;
              setValues((prev) => ({ ...prev, checkOut: val }));
              if (errors.checkOut) {
                setErrors((prev) => ({ ...prev, checkOut: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.checkOut)}
            aria-describedby={
              errors.checkOut ? `${formId}-checkout-err` : undefined
            }
            className="soft-input appearance-none tabular-nums"
          />
          {errors.checkOut && (
            <p
              id={`${formId}-checkout-err`}
              role="alert"
              className="mt-2 pl-1 text-xs font-medium text-[#B0564B]"
            >
              {errors.checkOut}
            </p>
          )}
        </div>

        <div>
          <span
            id={`${formId}-guests-label`}
            className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6F8F7A] mb-2 pl-1"
          >
            Guests
          </span>
          <div
            role="group"
            aria-labelledby={`${formId}-guests-label`}
            className="flex h-[50px] items-center justify-between rounded-[20px] bg-[#F7F8F6] px-1.5"
          >
            <button
              type="button"
              onClick={() => {
                setValues((prev) => ({
                  ...prev,
                  guests: Math.max(1, prev.guests - 1),
                }));
                if (errors.guests) {
                  setErrors((prev) => ({ ...prev, guests: undefined }));
                }
              }}
              disabled={values.guests <= 1}
              aria-label="Decrease guests"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#3F5A4B] hover:bg-[#EEF1EE] disabled:opacity-35 transition-colors duration-150"
            >
              <Minus size={15} strokeWidth={1.8} aria-hidden="true" />
            </button>
            <span
              aria-live="polite"
              className="text-sm font-semibold text-[#3F5A4B] tabular-nums"
            >
              {values.guests}
            </span>
            <button
              type="button"
              onClick={() => {
                setValues((prev) => ({
                  ...prev,
                  guests: Math.min(10, prev.guests + 1),
                }));
                if (errors.guests) {
                  setErrors((prev) => ({ ...prev, guests: undefined }));
                }
              }}
              disabled={values.guests >= 10}
              aria-label="Increase guests"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#3F5A4B] hover:bg-[#EEF1EE] disabled:opacity-35 transition-colors duration-150"
            >
              <Plus size={15} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
          {errors.guests && (
            <p
              id={`${formId}-guests-err`}
              role="alert"
              className="mt-2 pl-1 text-xs font-medium text-[#B0564B]"
            >
              {errors.guests}
            </p>
          )}
        </div>
      </div>

      {/* Optional Message */}
      <div>
        <label
          htmlFor={`${formId}-message`}
          className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6F8F7A] mb-2 pl-1"
        >
          Message (optional)
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          rows={4}
          value={values.message}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, message: e.target.value }))
          }
          placeholder="Room preference, arrival time, or local experience questions"
          className="soft-input py-3.5 resize-y"
        />
      </div>

      {/* Submit button & notice */}
      <div className="space-y-3 pt-2">
        <button
          type="submit"
          className="btn-pill-sage inline-flex w-full sm:w-auto min-h-[52px] items-center justify-center px-9 py-3 whitespace-nowrap"
        >
          Send on WhatsApp
        </button>

        <p
          id={`${formId}-notice`}
          className="text-[13px] font-normal text-[#7A8A80]"
        >
          {siteConfig.contactSection.formNotice}
        </p>
      </div>
    </form>
  );
}
