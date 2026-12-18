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
  const [draft, setDraft] = useState('');
  const join = interest === 'PodCreators Africa';
  const subject = booking
    ? 'Discovery call request'
    : join
      ? 'Join the PodCreators Africa mailing list'
      : 'OIKIA enquiry';

  function prepare(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const d = Object.fromEntries(new FormData(event.currentTarget));
    const message = [subject, d.name, d.email, d.company, d.service, d.project]
      .filter((v): v is string => typeof v === 'string' && v.length > 0)
      .join('\r\n');
    setDraft(message);
    window.location.href = `mailto:oikiaproduction@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  }

  return (
    <>
      {booking && (
        <p>
          Request a free 20-minute discovery call with OIKIA. We’ll arrange a time by email.
        </p>
      )}
      {join && (
        <p>
          Request to join the PodCreators Africa mailing list for upcoming programmes and events.
        </p>
      )}
      <form onSubmit={prepare} onChange={() => setDraft('')}>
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
          Send the draft in your email app to{' '}
          {join
            ? 'request updates from PodCreators Africa'
            : 'share these details with OIKIA so we can respond to your request'}
          .
        </p>
        <Notices />
        <button className="button text-only-button" type="submit">
          Open email draft
        </button>
        {draft && (
          <div role="status">
            <p>If your email app didn’t open, send this message to oikiaproduction@gmail.com.</p>
            <pre>{draft}</pre>
          </div>
        )}
      </form>
    </>
  );
}
