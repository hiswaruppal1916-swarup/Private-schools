import React from 'react';
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { EditorialReveal, SectionEyebrow } from '../MotionPrimitives';

export const ContactSection: React.FC = () => {
  const { state } = useSchool();
  const { siteContent } = state;

  const hasMapEmbed = Boolean(siteContent.googleMapsEmbedUrl && siteContent.googleMapsEmbedUrl.startsWith('http'));
  const directionsUrl = siteContent.googleMapsDirectionsUrl;
  const whatsappDigits = siteContent.whatsapp.replace(/\D/g, '');

  return (
    <section id="contact" className="surface-paper bg-ivory py-20 sm:py-24 lg:py-28">
      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <EditorialReveal>
              <SectionEyebrow>Contact &amp; Location</SectionEyebrow>
              <h2 className="mt-4 font-display text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-forest-deep sm:text-5xl">
                Visit the School Office.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-charcoal-soft">
                Contact details and exact campus map location are intentionally left editable so
                only confirmed institutional information is published.
              </p>

              <div className="mt-8 space-y-5 border-t border-sage-border pt-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-sage text-forest">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                      Official School Address
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal">
                      {siteContent.officialAddress}
                    </p>
                    {!siteContent.addressConfirmed && (
                      <span className="mt-1 inline-block rounded-sm bg-gold/15 px-2 py-0.5 text-[10px] font-medium text-gold-dark">
                        Awaiting final confirmation in Admin Dashboard
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-sage text-forest">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                      Phone &amp; WhatsApp
                    </p>
                    <p className="mt-1 text-sm text-charcoal">
                      {siteContent.phone || (
                        <span className="italic text-charcoal-muted">To be added in Admin Dashboard</span>
                      )}
                    </p>
                    {whatsappDigits.length >= 10 && (
                      <a
                        href={`https://wa.me/${whatsappDigits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-forest hover:text-gold-dark"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Chat on WhatsApp
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-sage text-forest">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                      Email
                    </p>
                    <p className="mt-1 text-sm text-charcoal">
                      {siteContent.email || (
                        <span className="italic text-charcoal-muted">To be added in Admin Dashboard</span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-sage text-forest">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                      Office Hours
                    </p>
                    <p className="mt-1 text-sm text-charcoal">{siteContent.officeHours}</p>
                  </div>
                </div>
              </div>

              {directionsUrl ? (
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2.5 rounded-sm bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-forest-light"
                >
                  <Navigation className="h-4 w-4" />
                  Get Directions
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <p className="mt-8 rounded-sm border border-sage-border bg-white px-4 py-3 text-xs text-charcoal-muted">
                  Add the verified Google Maps directions URL in the Admin Dashboard to enable the
                  &ldquo;Get Directions&rdquo; button.
                </p>
              )}
            </EditorialReveal>
          </div>

          <div className="lg:col-span-7">
            <EditorialReveal delay={0.12} className="overflow-hidden rounded-sm border border-sage-border bg-white shadow-soft">
              {hasMapEmbed ? (
                <iframe
                  title="Vidyabharati Abashik School Location Map"
                  src={siteContent.googleMapsEmbedUrl}
                  className="h-[420px] w-full border-0 sm:h-[460px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="flex h-[380px] flex-col items-center justify-center bg-sage-soft p-8 text-center sm:h-[440px]">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-white text-forest shadow-soft">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-3xl font-normal text-forest-deep">
                    Campus Location Pending Confirmation
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-charcoal-soft">
                    To avoid publishing an inaccurate pin, no location map is guessed here. Once the
                    official Google Maps embed link is confirmed, paste it into{' '}
                    <strong>Admin Dashboard → Contact &amp; Maps</strong> to activate the live
                    interactive map.
                  </p>
                </div>
              )}
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
