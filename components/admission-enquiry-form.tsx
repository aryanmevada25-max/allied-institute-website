'use client';

import { CheckCircle2, MessageCircle, Phone, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { GlassCard } from '@/components/glass-card';
import { Button } from '@/components/ui/button';

type EnquiryForm = {
  studentName: string;
  parentName: string;
  phoneNumber: string;
  className: string;
  stream: string;
  branchPreference: string;
  message: string;
};

type FormErrors = Partial<Record<keyof EnquiryForm, string>>;

const initialForm: EnquiryForm = {
  studentName: '',
  parentName: '',
  phoneNumber: '',
  className: '',
  stream: '',
  branchPreference: '',
  message: '',
};

const fieldClass =
  'w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-4 text-white outline-none transition placeholder:text-gray/60 focus:border-gold/70 focus:bg-black/55';

export function AdmissionEnquiryForm() {
  const [form, setForm] = useState<EnquiryForm>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState(false);
  const [submissions, setSubmissions] = useState<EnquiryForm[]>([]);

  const updateField = (field: keyof EnquiryForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSuccess(false);
  };

  const validate = () => {
    const nextErrors: FormErrors = {};
    const phone = form.phoneNumber.replace(/\D/g, '');

    if (!form.studentName.trim()) nextErrors.studentName = 'Student name is required.';
    if (!form.parentName.trim()) nextErrors.parentName = 'Parent name is required.';
    if (!phone) nextErrors.phoneNumber = 'Phone number is required.';
    if (phone && phone.length < 10) nextErrors.phoneNumber = 'Enter a valid 10 digit phone number.';
    if (!form.className) nextErrors.className = 'Please select a class.';
    if (!form.stream) nextErrors.stream = 'Please select a stream.';
    if (!form.branchPreference) nextErrors.branchPreference = 'Please select a branch.';
    if (!form.message.trim()) nextErrors.message = 'Please add a short message.';

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setSubmissions((current) => [form, ...current]);
    setSuccess(true);
    setForm(initialForm);
  };

  return (
    <GlassCard className="p-6 md:p-8">
      <form className="grid gap-5" onSubmit={handleSubmit} noValidate>
        {success ? (
          <div role="status" className="rounded-2xl border border-gold/30 bg-gold/10 p-4 text-sm text-gray">
            <div className="flex items-center gap-3 font-bold text-accentGold">
              <CheckCircle2 size={20} /> Enquiry submitted successfully.
            </div>
            <p className="mt-2">
              Your details are stored in frontend state for now. Backend connection can be added later.
            </p>
          </div>
        ) : null}

        <div className="grid gap-4 md:grid-cols-2">
          <FieldError id="student-name" label="Student Name" error={errors.studentName}>
            <input
              id="student-name"
              className={fieldClass}
              placeholder="Student Name *"
              autoComplete="name"
              aria-invalid={!!errors.studentName}
              aria-describedby={errors.studentName ? 'student-name-error' : undefined}
              value={form.studentName}
              onChange={(event) => updateField('studentName', event.target.value)}
            />
          </FieldError>
          <FieldError id="parent-name" label="Parent Name" error={errors.parentName}>
            <input
              id="parent-name"
              className={fieldClass}
              placeholder="Parent Name *"
              autoComplete="name"
              aria-invalid={!!errors.parentName}
              aria-describedby={errors.parentName ? 'parent-name-error' : undefined}
              value={form.parentName}
              onChange={(event) => updateField('parentName', event.target.value)}
            />
          </FieldError>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <FieldError id="phone-number" label="Phone Number" error={errors.phoneNumber}>
            <input
              id="phone-number"
              className={fieldClass}
              placeholder="Phone Number *"
              inputMode="tel"
              autoComplete="tel"
              aria-invalid={!!errors.phoneNumber}
              aria-describedby={errors.phoneNumber ? 'phone-number-error' : undefined}
              value={form.phoneNumber}
              onChange={(event) => updateField('phoneNumber', event.target.value)}
            />
          </FieldError>
          <FieldError id="class-name" label="Class" error={errors.className}>
            <select
              id="class-name"
              className={fieldClass}
              value={form.className}
              aria-invalid={!!errors.className}
              aria-describedby={errors.className ? 'class-name-error' : undefined}
              onChange={(event) => updateField('className', event.target.value)}
            >
              <option value="">Class *</option>
              <option>Class 6</option>
              <option>Class 7</option>
              <option>Class 8</option>
              <option>Class 9</option>
              <option>Class 10</option>
              <option>Class 11</option>
              <option>Class 12</option>
            </select>
          </FieldError>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <FieldError id="stream" label="Stream" error={errors.stream}>
            <select
              id="stream"
              className={fieldClass}
              value={form.stream}
              aria-invalid={!!errors.stream}
              aria-describedby={errors.stream ? 'stream-error' : undefined}
              onChange={(event) => updateField('stream', event.target.value)}
            >
              <option value="">Stream *</option>
              <option>Foundation</option>
              <option>Science</option>
              <option>Commerce</option>
              <option>Not Sure Yet</option>
            </select>
          </FieldError>
          <FieldError id="branch-preference" label="Branch Preference" error={errors.branchPreference}>
            <select
              id="branch-preference"
              className={fieldClass}
              value={form.branchPreference}
              aria-invalid={!!errors.branchPreference}
              aria-describedby={errors.branchPreference ? 'branch-preference-error' : undefined}
              onChange={(event) => updateField('branchPreference', event.target.value)}
            >
              <option value="">Branch Preference *</option>
              <option>Ghodasar Branch</option>
              <option>Vatva Branch</option>
            </select>
          </FieldError>
        </div>

        <FieldError id="message" label="Message" error={errors.message}>
          <textarea
            id="message"
            className={`${fieldClass} min-h-36 resize-none`}
            placeholder="Message *"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error' : undefined}
            value={form.message}
            onChange={(event) => updateField('message', event.target.value)}
          />
        </FieldError>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="submit" className="w-full sm:w-auto">
            Submit Enquiry <Send size={17} />
          </Button>
          <Button asChild variant="outline" className="w-full sm:w-auto">
            <a href="https://wa.me/916352165344?text=I%20want%20to%20know%20about%20admission%20for%20Allied%20Institute">
              WhatsApp CTA <MessageCircle size={17} />
            </a>
          </Button>
          <Button asChild variant="outline" className="w-full sm:w-auto">
            <a href="tel:916352165344">
              Call Now <Phone size={17} />
            </a>
          </Button>
        </div>

        <p className="text-xs text-gray/75">
          Frontend state entries this session: <span className="font-bold text-accentGold">{submissions.length}</span>
        </p>
      </form>
    </GlassCard>
  );
}

function FieldError({
  children,
  error,
  id,
  label,
}: {
  children: React.ReactNode;
  error?: string;
  id: string;
  label: string;
}) {
  return (
    <label htmlFor={id} className="block">
      <span className="sr-only">{label}</span>
      {children}
      {error ? (
        <span id={`${id}-error`} role="alert" className="mt-2 block text-xs font-semibold text-red-300">
          {error}
        </span>
      ) : null}
    </label>
  );
}
