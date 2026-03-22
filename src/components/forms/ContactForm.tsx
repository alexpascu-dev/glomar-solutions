'use client';

import { useActionState } from 'react';
import { submitContact, ContactState } from '@/actions/contact';

interface ContactFormProps {
  namePlaceholder: string;
  emailPlaceholder: string;
  phonePlaceholder: string;
  messagePlaceholder: string;
  submitLabel: string;
  successMessage: string;
  errorMessage: string;
}

const initialState: ContactState = { status: 'idle' };

export function ContactForm({
  namePlaceholder,
  emailPlaceholder,
  phonePlaceholder,
  messagePlaceholder,
  submitLabel,
  successMessage,
  errorMessage,
}: ContactFormProps) {
  const [state, action, pending] = useActionState(submitContact, initialState);

  if (state.status === 'success') {
    return (
      <p
        className="font-[family-name:var(--font-body)]"
        style={{ fontSize: '0.95rem', color: '#2ECC8A', lineHeight: '1.8' }}
      >
        {successMessage}
      </p>
    );
  }

  return (
    <form action={action} className="flex flex-col gap-6">
      <input
        name="name"
        type="text"
        placeholder={namePlaceholder}
        className="form-input"
        required
      />
      <input
        name="email"
        type="email"
        placeholder={emailPlaceholder}
        className="form-input"
        required
      />
      <input
        name="phone"
        type="tel"
        placeholder={phonePlaceholder}
        className="form-input"
      />
      <textarea
        name="message"
        rows={4}
        placeholder={messagePlaceholder}
        className="form-input resize-none"
        required
      />

      {state.status === 'error' && (
        <p className="font-[family-name:var(--font-body)] text-sm" style={{ color: '#e55' }}>
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="flex items-center gap-3 self-start cursor-pointer transition-colors duration-200 disabled:opacity-50"
        style={{
          padding: '0.9rem 2rem',
          backgroundColor: '#1a1a1a',
          color: '#ffffff',
          fontFamily: 'var(--font-body)',
          fontSize: '0.8rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          fontWeight: 500,
          border: 'none',
          borderRadius: 0,
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#2ECC8A';
          (e.currentTarget as HTMLButtonElement).style.color = '#1a1a1a';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#1a1a1a';
          (e.currentTarget as HTMLButtonElement).style.color = '#ffffff';
        }}
      >
        {pending ? '...' : submitLabel}
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
          <path d="M4 12L12 4M12 4H5.5M12 4V10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </form>
  );
}
