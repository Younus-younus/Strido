import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Privacy() {
  const navigate = useNavigate();

  const sections = [
    {
      title: 'Data We Collect',
      content:
        'Strido collects minimal learning data such as session progress and subject selections to personalise the learning experience.',
    },
    {
      title: 'How We Use Your Data',
      content:
        'We use your data solely to improve your study sessions and personalise your experience. Analytics may be used to improve product performance.',
    },
    {
      title: 'Data Sharing',
      content: 'We do not sell user data. Your information is never shared with third parties for marketing purposes.',
    },
    {
      title: 'Data Security',
      content:
        'We use secure infrastructure providers to keep your information safe. All data is handled with industry-standard encryption practices.',
    },
    {
      title: 'Your Agreement',
      content:
        'By using Strido, you agree to responsible use of your learning data as described in this policy.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <header className="sticky top-0 z-40 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3">
          <button
            data-testid="privacy-back-btn"
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 text-[#6B7280] hover:text-[#374151] transition-colors duration-150"
          >
            <ArrowLeft size={16} strokeWidth={1.5} />
            <span className="text-sm font-medium">Back</span>
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          data-testid="privacy-content"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-[#8B5CF6] mb-3">Legal</p>
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900 mb-2">Privacy Policy</h1>
          <p className="text-sm text-[#6B7280] mb-10">Last updated: February 2026</p>

          <div className="space-y-8">
            {sections.map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: i * 0.06 }}
                className="border-b border-[#E5E7EB] pb-8 last:border-b-0"
              >
                <h2 className="text-base font-semibold text-gray-900 mb-2">{section.title}</h2>
                <p className="text-sm text-[#374151] leading-relaxed">{section.content}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-[#E5E7EB]">
            <p className="text-xs text-[#6B7280]">
              For questions about this policy, you can reach the Strido team through the app settings.
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
