import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, BookOpen, ChevronRight, LogOut, Shield } from 'lucide-react';
import Layout from '@/components/Layout';

function InfoRow({ label, value }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-[#E5E7EB] last:border-b-0">
      <span className="text-sm text-[#6B7280]">{label}</span>
      <span className="text-sm font-medium text-gray-900">{value}</span>
    </div>
  );
}

function SectionCard({ title, children }) {
  return (
    <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 mb-4">
      <p className="text-xs font-medium uppercase tracking-widest text-[#6B7280] mb-4">{title}</p>
      {children}
    </div>
  );
}

export default function Settings() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem('strido_user');
    if (raw) setUser(JSON.parse(raw));
  }, []);

  const handleReset = () => {
    localStorage.removeItem('strido_user');
    navigate('/onboarding');
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          data-testid="settings-page"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-[#6B7280] mb-1.5">Account</p>
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900 mb-8">Settings</h1>

          {user ? (
            <>
              <SectionCard title="Your Profile">
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-[#E5E7EB]">
                  <div className="w-10 h-10 rounded-full bg-[#8B5CF6]/10 flex items-center justify-center">
                    <User size={18} className="text-[#8B5CF6]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Student</p>
                    <p className="text-xs text-[#6B7280]">{user.board} · Class {user.class}</p>
                  </div>
                </div>
                <InfoRow label="Board" value={user.board} />
                <InfoRow label="Class" value={`Class ${user.class}`} />
                <InfoRow label="Stream" value={user.stream} />
              </SectionCard>

              <SectionCard title="Subjects">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen size={14} className="text-[#8B5CF6]" strokeWidth={1.5} />
                  <span className="text-xs text-[#6B7280]">{user.subjects.length} subjects selected</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {user.subjects.map((sub) => (
                    <span
                      key={sub}
                      data-testid={`settings-subject-tag-${sub.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-xs bg-[#8B5CF6]/8 text-[#8B5CF6] border border-[#8B5CF6]/20 px-3 py-1 rounded-full font-medium"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </SectionCard>
            </>
          ) : (
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 mb-4 text-center">
              <p className="text-sm text-[#6B7280]">No profile data found.</p>
              <button
                onClick={() => navigate('/onboarding')}
                data-testid="settings-go-onboarding-btn"
                className="mt-3 text-sm text-[#8B5CF6] font-medium hover:underline"
              >
                Complete Onboarding
              </button>
            </div>
          )}

          <SectionCard title="App">
            <Link
              to="/privacy"
              data-testid="settings-privacy-link"
              className="flex items-center justify-between py-3 border-b border-[#E5E7EB] hover:text-[#374151] transition-colors duration-150"
            >
              <div className="flex items-center gap-2">
                <Shield size={14} className="text-[#6B7280]" strokeWidth={1.5} />
                <span className="text-sm text-[#374151]">Privacy Policy</span>
              </div>
              <ChevronRight size={14} className="text-gray-400" strokeWidth={1.5} />
            </Link>
            <div className="flex items-center justify-between py-3">
              <span className="text-sm text-[#6B7280]">Version</span>
              <span className="text-xs text-gray-400">0.1.0 — Base</span>
            </div>
          </SectionCard>

          {user && (
            <button
              data-testid="settings-reset-btn"
              onClick={handleReset}
              className="w-full flex items-center justify-center gap-2 border border-red-200 text-red-500 hover:bg-red-50 py-3 rounded-xl text-sm font-medium transition-colors duration-150 mt-2"
            >
              <LogOut size={14} strokeWidth={1.5} />
              Reset Profile & Restart Onboarding
            </button>
          )}
        </motion.div>
      </div>
    </Layout>
  );
}
