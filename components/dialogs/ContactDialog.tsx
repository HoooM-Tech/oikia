'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useModal } from '../providers/ModalProvider';
import RequestForm from '../forms/RequestForm';

export default function ContactDialog() {
  const { contactState, closeContact } = useModal();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeTab, setActiveTab] = useState<'enquiry' | 'booking'>('enquiry');
  const join = contactState.interest === 'PodCreators Africa';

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

      <div id={`${activeTab}-panel`}>
        <RequestForm
          key={activeTab}
          booking={activeTab === 'booking'}
          interest={contactState.interest}
        />
      </div>
    </dialog>
  );
}
