import React, { useState } from 'react';
import { CheckCircle2, Lock, Phone, Send } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { EditorialReveal, SectionEyebrow } from '../MotionPrimitives';
import { WhatsAppIcon } from '../WhatsAppIcon';

const CLASSES = [
  'Class I',
  'Class II',
  'Class III',
  'Class IV',
  'Class V',
  'Class VI',
  'Class VII',
  'Class VIII',
  'Class IX',
  'Class X',
];

export const AdmissionSection: React.FC = () => {
  const { state, addEnquiry } = useSchool();
  const { siteContent } = state;

  const [parentName, setParentName] = useState('');
  const [studentName, setStudentName] = useState('');
  const [applyingClass, setApplyingClass] = useState('Class I');
  const [contactNumber, setContactNumber] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [hostelRequirement, setHostelRequirement] = useState<
    'Residential (Hostel)' | 'Day Scholar Enquiry' | 'Need Guidance'
  >('Residential (Hostel)');
  const [message, setMessage] = useState('');
  const [websiteTrap, setWebsiteTrap] = useState(''); // Honeypot spam protection
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Honeypot check
    if (websiteTrap) return;

    if (!parentName.trim() || !studentName.trim() || !contactNumber.trim()) {
      setError('Please enter Parent/Guardian Name, Student Name, and a valid Contact Number.');
      return;
    }

    const digits = contactNumber.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please provide at least a 10-digit contact phone number.');
      return;
    }

    setSubmitting(true);
    try {
      await addEnquiry({
        parentName: parentName.trim(),
        studentName: studentName.trim(),
        applyingClass,
        contactNumber: contactNumber.trim(),
        whatsappNumber: whatsappNumber.trim() || undefined,
        email: email.trim() || undefined,
        hostelRequirement,
        message: message.trim(),
      });
      setSuccess(true);
    } catch {
      setError('Unable to save your enquiry right now. Please try again or contact the office.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSuccess(false);
    setParentName('');
    setStudentName('');
    setContactNumber('');
    setWhatsappNumber('');
    setEmail('');
    setMessage('');
    setError('');
  };

  const whatsappDigits = siteContent.whatsapp.replace(/\D/g, '');

  return (
    <section id="admissions" className="relative bg-forest-deep py-20 text-ivory sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial intro */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <SectionEyebrow light>Admissions Enquiry</SectionEyebrow>
              <h2 className="mt-4 font-display text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-white sm:text-5xl">
                Begin Your Child&apos;s Journey With Us.
              </h2>
              <p className="mt-5 text-sm leading-[1.8] text-ivory/80 sm:text-[15px]">
                Submit an admission enquiry for Class I to Class X. Our school office will review
                your message and follow up regarding seat availability, hostel accommodation,
                campus visits, and admission requirements.
              </p>

              <div className="mt-8 space-y-4 border-t border-white/15 pt-6 text-xs leading-relaxed text-ivory/75">
                <div className="flex items-start gap-3">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <p>
                    <strong className="text-ivory">Private &amp; Secure:</strong> Student and parent
                    enquiry records are never published or shared publicly. Only authorized school
                    administrators can review submissions.
                  </p>
                </div>
                <p className="text-ivory/60">
                  Submitting an enquiry requests information only and does not confirm admission.
                </p>
              </div>

              {(whatsappDigits.length >= 10 || siteContent.phone) && (
                <div className="mt-7 flex flex-wrap gap-3">
                  {whatsappDigits.length >= 10 && (
                    <a
                      href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                        'Hello Vidyabharati Abashik School, I would like to enquire about admission.'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm bg-[#25D366] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#1FB859]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      WhatsApp Us
                    </a>
                  )}
                  {siteContent.phone && (
                    <a
                      href={`tel:${siteContent.phone.replace(/[^\d+]/g, '')}`}
                      className="inline-flex items-center gap-2 rounded-sm border border-gold/50 bg-gold/10 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold-light transition-colors hover:bg-gold hover:text-forest-deep"
                    >
                      <Phone className="h-4 w-4" />
                      Call {siteContent.phone}
                    </a>
                  )}
                </div>
              )}
            </EditorialReveal>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <EditorialReveal delay={0.12} className="rounded-sm bg-ivory p-6 text-charcoal shadow-elevated sm:p-8 lg:p-10">
              {success ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-forest" />
                  <h3 className="font-display text-3xl font-medium text-forest-deep">
                    Enquiry Received
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal-soft">
                    Thank you, <strong>{parentName}</strong>. Your admission enquiry for{' '}
                    <strong>{studentName}</strong> ({applyingClass}) has been saved privately for
                    our school office. Please note this does not confirm admission — our staff will
                    get in touch to guide the next steps.
                  </p>
                  <button
                    onClick={resetForm}
                    className="mt-7 rounded-sm bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory hover:bg-forest-light"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Honeypot field */}
                  <input
                    type="text"
                    name="website"
                    value={websiteTrap}
                    onChange={(e) => setWebsiteTrap(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="border-b border-sage-border pb-4">
                    <h3 className="font-display text-2xl font-medium text-forest-deep">
                      Admission Enquiry Form
                    </h3>
                    <p className="mt-1 text-xs text-charcoal-muted">
                      Fields marked * are required
                    </p>
                  </div>

                  {error && (
                    <div className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                      {error}
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enq-parent" className="mb-1.5 block text-xs font-medium text-charcoal">
                        Parent / Guardian Name *
                      </label>
                      <input
                        id="enq-parent"
                        type="text"
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        className="w-full rounded-sm border border-sage-border bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-forest"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="enq-student" className="mb-1.5 block text-xs font-medium text-charcoal">
                        Student Name *
                      </label>
                      <input
                        id="enq-student"
                        type="text"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        className="w-full rounded-sm border border-sage-border bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-forest"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enq-class" className="mb-1.5 block text-xs font-medium text-charcoal">
                        Applying For Class *
                      </label>
                      <select
                        id="enq-class"
                        value={applyingClass}
                        onChange={(e) => setApplyingClass(e.target.value)}
                        className="w-full rounded-sm border border-sage-border bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-forest"
                      >
                        {CLASSES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="enq-hostel" className="mb-1.5 block text-xs font-medium text-charcoal">
                        Residential / Hostel Requirement
                      </label>
                      <select
                        id="enq-hostel"
                        value={hostelRequirement}
                        onChange={(e) =>
                          setHostelRequirement(
                            e.target.value as 'Residential (Hostel)' | 'Day Scholar Enquiry' | 'Need Guidance'
                          )
                        }
                        className="w-full rounded-sm border border-sage-border bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-forest"
                      >
                        <option value="Residential (Hostel)">Residential (Hostel)</option>
                        <option value="Day Scholar Enquiry">Day Scholar Enquiry</option>
                        <option value="Need Guidance">Need Guidance</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enq-phone" className="mb-1.5 block text-xs font-medium text-charcoal">
                        Contact Number *
                      </label>
                      <input
                        id="enq-phone"
                        type="tel"
                        value={contactNumber}
                        onChange={(e) => setContactNumber(e.target.value)}
                        placeholder="+91"
                        className="w-full rounded-sm border border-sage-border bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-forest"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="enq-wa" className="mb-1.5 block text-xs font-medium text-charcoal">
                        WhatsApp Number (optional)
                      </label>
                      <input
                        id="enq-wa"
                        type="tel"
                        value={whatsappNumber}
                        onChange={(e) => setWhatsappNumber(e.target.value)}
                        className="w-full rounded-sm border border-sage-border bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-forest"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enq-email" className="mb-1.5 block text-xs font-medium text-charcoal">
                      Email Address (optional)
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-sm border border-sage-border bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-forest"
                    />
                  </div>

                  <div>
                    <label htmlFor="enq-msg" className="mb-1.5 block text-xs font-medium text-charcoal">
                      Message / Questions
                    </label>
                    <textarea
                      id="enq-msg"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share preferred visiting day or questions about residential facilities..."
                      className="w-full rounded-sm border border-sage-border bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-forest"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-forest px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-forest-light disabled:opacity-60 sm:w-auto"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {submitting ? 'Submitting Enquiry...' : 'Submit Admission Enquiry'}
                  </button>
                </form>
              )}
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
