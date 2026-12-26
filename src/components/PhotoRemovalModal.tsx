import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ShieldAlert, X } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { LUXURY_EASE } from './MotionPrimitives';

interface PhotoRemovalModalProps {
  open: boolean;
  onClose: () => void;
}

export const PhotoRemovalModal: React.FC<PhotoRemovalModalProps> = ({ open, onClose }) => {
  const { addRemovalRequest } = useSchool();
  const [requesterName, setRequesterName] = useState('');
  const [relationship, setRelationship] = useState('Parent / Guardian');
  const [contactNumber, setContactNumber] = useState('');
  const [email, setEmail] = useState('');
  const [photoDescription, setPhotoDescription] = useState('');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!requesterName.trim() || !contactNumber.trim() || !photoDescription.trim() || !reason.trim()) {
      setError('Please complete all required fields.');
      return;
    }
    setSubmitting(true);
    try {
      await addRemovalRequest({
        requesterName: requesterName.trim(),
        relationship,
        contactNumber: contactNumber.trim(),
        email: email.trim() || undefined,
        photoDescription: photoDescription.trim(),
        reason: reason.trim(),
      });
      setSubmitted(true);
    } catch {
      setError('Unable to submit your request right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setRequesterName('');
    setContactNumber('');
    setEmail('');
    setPhotoDescription('');
    setReason('');
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-navy-deep/75 p-4 backdrop-blur-sm"
          onClick={resetAndClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-sm border border-sage-border bg-ivory p-6 shadow-elevated sm:p-8"
          >
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-sage-border pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-forest/10 text-forest">
                  <ShieldAlert className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-medium text-forest-deep">
                    Photo Removal Request
                  </h3>
                  <p className="text-xs text-charcoal-muted">
                    Child privacy & guardian consent protection
                  </p>
                </div>
              </div>
              <button
                onClick={resetAndClose}
                className="p-1.5 text-charcoal-muted transition-colors hover:text-forest-deep"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto mb-3 h-11 w-11 text-forest" />
                <h4 className="font-display text-2xl font-medium text-forest-deep">
                  Request Recorded
                </h4>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-charcoal-soft">
                  Thank you. Your photo removal request has been forwarded privately to the school
                  administrator for prompt review and action.
                </p>
                <button
                  onClick={resetAndClose}
                  className="mt-6 rounded-sm bg-forest px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory hover:bg-forest-light"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <p className="text-xs leading-relaxed text-charcoal-soft">
                  If you are a parent, guardian, or individual requesting removal of a photograph
                  published on this website, please share the details below. Your contact details
                  remain strictly private and visible only to authorized school administrators.
                </p>

                {error && (
                  <p className="rounded-sm border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                    {error}
                  </p>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-charcoal">Your Name *</label>
                    <input
                      type="text"
                      value={requesterName}
                      onChange={(e) => setRequesterName(e.target.value)}
                      className="w-full rounded-sm border border-sage-border bg-white px-3 py-2.5 text-sm outline-none focus:border-forest"
                      required
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-charcoal">Relationship</label>
                    <select
                      value={relationship}
                      onChange={(e) => setRelationship(e.target.value)}
                      className="w-full rounded-sm border border-sage-border bg-white px-3 py-2.5 text-sm outline-none focus:border-forest"
                    >
                      <option>Parent / Guardian</option>
                      <option>Featured Individual</option>
                      <option>Staff Member</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-charcoal">Contact Number *</label>
                    <input
                      type="tel"
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      className="w-full rounded-sm border border-sage-border bg-white px-3 py-2.5 text-sm outline-none focus:border-forest"
                      required
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-charcoal">Email (optional)</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-sm border border-sage-border bg-white px-3 py-2.5 text-sm outline-none focus:border-forest"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-charcoal">
                    Photograph Title / Location on Site *
                  </label>
                  <input
                    type="text"
                    value={photoDescription}
                    onChange={(e) => setPhotoDescription(e.target.value)}
                    placeholder="e.g., Gallery → School Functions, image title"
                    className="w-full rounded-sm border border-sage-border bg-white px-3 py-2.5 text-sm outline-none focus:border-forest"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-charcoal">Reason for Request *</label>
                  <textarea
                    rows={3}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full rounded-sm border border-sage-border bg-white px-3 py-2.5 text-sm outline-none focus:border-forest"
                    required
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="rounded-sm border border-sage-border px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-charcoal hover:bg-sage-soft"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="rounded-sm bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ivory hover:bg-forest-light disabled:opacity-60"
                  >
                    {submitting ? 'Submitting...' : 'Submit Request'}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
