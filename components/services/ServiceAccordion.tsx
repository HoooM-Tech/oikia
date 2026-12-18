'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SERVICES } from '../../lib/constants';
import { useModal } from '../providers/ModalProvider';

interface ServiceAccordionProps {
  detailed?: boolean;
}

export default function ServiceAccordion({ detailed = false }: ServiceAccordionProps) {
  const [activeId, setActiveId] = useState<string>('podcast-marketing');
  const { openContact } = useModal();

  const activeService = SERVICES.find(s => s.id === activeId) || SERVICES[0];

  return (
    <div className={detailed ? 'service-layout detailed-services' : 'service-layout'}>
      {/* Visual Artwork Stage */}
      <div
        className="service-art reveal in-view"
        aria-hidden="true"
        style={{ background: activeService.color }}
        data-tone={activeService.tone || 'dark'}
      >
        <div className="art-lines" />
        <span className="art-top">OIKIA / IN GOOD COMPANY</span>
        <div className="service-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            id="service-image"
            src={`/assets/${activeService.art}`}
            alt=""
            width={1200}
            height={1600}
            loading="lazy"
          />
        </div>
        <span className="service-art-word" id="service-art-word">
          {activeService.wordFirst}
          <br />
          <i>{activeService.wordSecond}</i>
        </span>
        <span className="art-bottom">A LITTLE PERSPECTIVE GOES A LONG WAY.</span>
        <span className="art-star">✳</span>
      </div>

      {/* Accordion List */}
      <div className="service-list reveal in-view">
        {SERVICES.filter(s => !detailed || !s.tag).map(service => {
          const isOpen = service.id === activeId;
          return (
            <details
              key={service.id}
              className="service"
              name="services"
              open={isOpen}
              onClick={(e) => {
                e.preventDefault();
                setActiveId(service.id);
              }}
            >
              <summary>
                {!detailed && <span className="service-number">{service.number}</span>}
                <div className="service-title-wrap">
                  <h3>{service.title}</h3>
                  {service.tag && <span className="small-tag">{service.tag}</span>}
                </div>
                <span className="plus" aria-hidden="true" />
              </summary>
              {isOpen && (
                <div className="service-description">
                  <p>{service.description}</p>
                  {detailed && service.items && service.items.length > 0 && (
                    <ul>
                      {service.items.map(item => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {service.ctaText && (
                    <button
                      className="text-link"
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openContact(service.interest, service.id !== 'consultation');
                      }}
                    >
                      <span>{service.ctaText}</span>
                      <span>↗</span>
                    </button>
                  )}
                </div>
              )}
            </details>
          );
        })}
        <p className="service-footnote">
          <Link href="/services-work#selected-work" className="text-link">
            View Work
          </Link>
        </p>
      </div>
    </div>
  );
}
