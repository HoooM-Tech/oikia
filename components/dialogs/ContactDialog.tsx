'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useModal } from '../providers/ModalProvider';
import RequestForm from '../forms/RequestForm';
import { CALENDLY_URL } from '../../lib/constants';

export default function ContactDialog() {
  const { contactState, closeContact } = useModal();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeTab, setActiveTab] = useState<'enquiry' | 'booking'>('enquiry');
  const join = contactState.interest === 'PodCreators Africa';

  const calendlyEmbedUrl = `${CALENDLY_URL}?hide_gdpr_banner=1&background_color=f4f0e8&text_color=101010&primary_color=2f5bff`;

  useEffect(() => {
    if (contactState.isOpen) {
      setActiveTab(contactState.isBooking ? 'booking' : 'enquiry');
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [contactState]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      closeContact();
    }
  };

  if (!contactState.isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      className="contact-dialog light-dialog"
      aria-labelledby="contact-dialog-title"
      onClick={handleBackdropClick}
      onClose={closeContact}
    >
      <button
        className="dialog-close"
        onClick={closeContact}
        aria-label="Close conversation form"
        type="button"
      >
        ×
      </button>
      <span className="dialog-eyebrow">GOOD STORIES START WITH A CONVERSATION.</span>
      <h2 id="contact-dialog-title">
        {join ? (
          <>
            Join the <em>mailing list.</em>
          </>
        ) : (
          <>
            Let’s <em>talk.</em>
          </>
        )}
      </h2>

      {!join && (
        <div className="contact-tabs">
          <button
            type="button"
            aria-selected={activeTab === 'enquiry'}
            onClick={() => setActiveTab('enquiry')}
          >
            Send an enquiry
          </button>
          <button
            type="button"
            aria-selected={activeTab === 'booking'}
            onClick={() => setActiveTab('booking')}
          >
            Book a Discovery Call
          </button>
        </div>
      )}

      {activeTab === 'booking' && !join ? (
        <div id="booking-panel">
          <p>Book a free 20-minute discovery call with Damilola Oyeleke.</p>
          <div className="calendly-embed-wrap">
            <iframe
              src={calendlyEmbedUrl}
              title="Book a 20-Minute Discovery Call with OIKIA"
              loading="lazy"
            />
          </div>
          <div className="calendly-actions">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              <span>Open Calendly in a new tab</span>
              <span>↗</span>
            </a>
            <button
              type="button"
              className="text-link"
              onClick={() => setActiveTab('enquiry')}
            >
              <span>Send an enquiry instead</span>
              <span>↗</span>
            </button>
          </div>
        </div>
      ) : (
        <div id="enquiry-panel">
          <RequestForm key="enquiry" interest={contactState.interest} />
        </div>
      )}
    </dialog>
  );
}
