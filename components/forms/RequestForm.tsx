'use client';

import React, { useState } from 'react';
import { SERVICES } from '../../lib/constants';
import { useModal } from '../providers/ModalProvider';

export function Notices() {
  const { openInfo } = useModal();
  const links: Array<[string, string]> = [
    ['privacy', 'Privacy policy'],
    ['terms', 'Terms'],
    ['cookies', 'Cookie notice']
  ];

  return (
    <div className="notices">
      {links.map(([key, label]) => (
        <button key={key} type="button" onClick={() => openInfo(key, true)}>
          {label}
        </button>
      ))}
    </div>
  );
}

interface RequestFormProps {
  booking?: boolean;
  interest?: string;
}

export default function RequestForm({ booking = false, interest = '' }: RequestFormProps) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const join = interest === 'PodCreators Africa';
  const requestType = booking ? 'booking' : join ? 'community' : 'enquiry';

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: requestType,
          name: data.name,
          email: data.email,
          company: data.company,
          service: data.service,
          project: data.project
        })
      });

      const result = await response.json();

      if (!response.ok) {
        setStatus('error');
        setFeedback(
          result.error ||
          'Unable to send right now. Please try again or email oikiaproduction@gmail.com.'
        );
        return;
      }

      setStatus('success');
      setFeedback(
        join
          ? 'Your request to join PodCreators Africa has been sent. We’ll be in touch soon.'
          : booking
            ? 'Your discovery call request has been sent. Damilola’s team will reply by email with available times.'
            : 'Your enquiry has been sent to the OIKIA team. We’ll be in touch shortly.'
      );
      form.reset();
    } catch {
      setStatus('error');
      setFeedback(
        'Network error while sending. Please try again or email oikiaproduction@gmail.com.'
      );
    }
  }

  const buttonLabel =
    status === 'submitting'
      ? 'Sending...'
      : join
        ? 'Join mailing list'
        : booking
          ? 'Request discovery call'
          : 'Send enquiry';

  return (
    <>
      {booking && (
        <p>
          Request a free 20-minute discovery call with Damilola Oyeleke. We’ll arrange a time by email.
        </p>
      )}
      {join && (
        <p>
          Request to join the PodCreators Africa mailing list for upcoming programmes and events.
        </p>
      )}

      {status === 'success' ? (
        <div className="enquiry-preview" role="status">
          <h3>Thank you.</h3>
          <p>{feedback}</p>
          <button
            type="button"
            className="text-link"
            onClick={() => {
              setStatus('idle');
              setFeedback('');
            }}
          >
            <span>Send another message</span>
            <span>↗</span>
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          onChange={() => {
            if (status === 'error') {
              setStatus('idle');
              setFeedback('');
            }
          }}
        >
          <div className="form-pair">
            <label>
              Your name
              <input name="name" autoComplete="name" required maxLength={100} />
            </label>
            <label>
              Email address
              <input name="email" type="email" autoComplete="email" required maxLength={254} />
            </label>
          </div>
          {!join && (
            <>
              <div className="form-pair">
                <label>
                  Company or podcast {booking ? '' : '(optional)'}
                  <input
                    name="company"
                    autoComplete="organization"
                    maxLength={120}
                    required={booking}
                  />
                </label>
                <label>
                  Service interest (optional)
                  <select name="service" defaultValue={interest}>
                    <option value="">Help me decide</option>
                    {SERVICES.filter(s => !s.tag).map(s => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label>
                Project details
                <textarea
                  name="project"
                  required
                  maxLength={900}
                  placeholder="Tell us about your show and what you’d like to achieve."
                />
              </label>
            </>
          )}
          <p>
            {join
              ? 'We’ll send your request to join PodCreators Africa directly to the OIKIA team.'
              : 'We’ll send these details directly to the OIKIA team so we can respond to your request.'}
          </p>
          <Notices />
          <button
            className="button text-only-button"
            type="submit"
            disabled={status === 'submitting'}
          >
            {buttonLabel}
          </button>
          {status === 'error' && (
            <div role="alert">
              <p>{feedback}</p>
            </div>
          )}
        </form>
      )}
    </>
  );
}
