import { useState } from 'react';
import { Check } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function EarlyAccessModal({ open, onClose }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  const handleOpenChange = (isOpen) => {
    if (!isOpen) {
      onClose();
      setTimeout(() => {
        setSubmitted(false);
        setEmail('');
      }, 300);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-sm mx-4">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-gray-900">
            Join Early Access
          </DialogTitle>
        </DialogHeader>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4 pt-1">
            <p className="text-sm text-[#6B7280]">
              Get full access to all subjects and streams when Strido opens fully.
            </p>
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              data-testid="early-access-email-input"
              className="w-full border border-gray-300 focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] focus:outline-none rounded-lg px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 transition-colors duration-150"
            />
            <button
              type="submit"
              data-testid="early-access-submit-btn"
              className="w-full bg-[#F97316] hover:bg-orange-600 text-white py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 active:scale-95"
            >
              Get Early Access
            </button>
          </form>
        ) : (
          <div className="py-6 text-center" data-testid="early-access-success-msg">
            <div className="w-11 h-11 rounded-full bg-[#86C78A]/20 flex items-center justify-center mx-auto mb-3">
              <Check size={18} className="text-[#86C78A]" />
            </div>
            <p className="text-gray-900 font-medium text-sm">You're on the early access list.</p>
            <p className="text-[#6B7280] text-xs mt-1">We'll reach out when your access is ready.</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
