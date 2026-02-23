import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Lock } from 'lucide-react';
import Layout from '@/components/Layout';
import EarlyAccessModal from '@/components/EarlyAccessModal';
import { SUBJECTS_BY_STREAM, SUBJECTS_CLASS_10 } from '@/data/mockData';

function SubjectCard({ subject, isActive, onStartSession, onJoinEarlyAccess, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.07 }}
      data-testid={`subject-card-${subject.id}`}
      className={`bg-white border border-[#E5E7EB] rounded-xl p-6 transition-shadow duration-200 ${isActive ? 'hover:shadow-md' : 'opacity-70'}`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <BookOpen size={15} className={isActive ? 'text-[#8B5CF6]' : 'text-gray-400'} strokeWidth={1.5} />
          <h3 className="text-base font-semibold text-gray-900">{subject.name}</h3>
        </div>
        {!isActive && <Lock size={13} className="text-gray-400" strokeWidth={1.5} />}
      </div>

      <div className="flex items-center gap-3 mb-1">
        <span className="text-xs text-[#6B7280]">
          Mastery <span className="font-semibold text-gray-700" data-testid={`mastery-${subject.id}`}>{subject.mastery}%</span>
        </span>
        {subject.unclearTopics > 0 && (
          <span className="text-xs text-amber-600 font-medium" data-testid={`unclear-${subject.id}`}>
            {subject.unclearTopics} unclear
          </span>
        )}
      </div>

      <p className="text-xs text-[#6B7280] mb-5">{subject.currentChapter}</p>

      {isActive ? (
        <>
          <div className="mb-5">
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-[#6B7280]">{subject.completedTopics} of {subject.totalTopics} topics</span>
              <span className="font-semibold text-[#8B5CF6]">{subject.progress}%</span>
            </div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#8B5CF6] rounded-full"
                style={{ width: `${subject.progress}%`, transition: 'width 0.6s ease' }}
              />
            </div>
          </div>
          <button
            data-testid={`start-session-${subject.id}`}
            onClick={onStartSession}
            className="w-full bg-[#F97316] hover:bg-orange-600 text-white py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 active:scale-95"
          >
            Start Session
          </button>
        </>
      ) : (
        <>
          <p className="text-xs text-[#6B7280] mb-5 leading-relaxed">
            Unlock full stream — Join Early Access
          </p>
          <button
            data-testid={`join-early-access-${subject.id}`}
            onClick={onJoinEarlyAccess}
            className="w-full border border-[#8B5CF6] text-[#8B5CF6] hover:bg-[#8B5CF6]/5 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150"
          >
            Join Early Access
          </button>
        </>
      )}
    </motion.div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem('strido_user');
    if (!raw) { navigate('/onboarding'); return; }
    const parsed = JSON.parse(raw);
    setUser(parsed);
    if (parsed.class === '10') {
      setSubjects(SUBJECTS_CLASS_10);
    } else {
      const allSubjects = SUBJECTS_BY_STREAM[parsed.stream] || [];
      const filtered = allSubjects.filter((s) => parsed.subjects.includes(s.name));
      setSubjects(filtered);
    }
  }, [navigate]);

  const handleStartSession = (subject) => {
    sessionStorage.setItem('strido_current_subject', subject.name);
    navigate(`/session?subject=${encodeURIComponent(subject.name)}`);
  };

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  if (!user) return null;

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
          data-testid="dashboard-header"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-[#6B7280] mb-1.5">
            {user.board} · Class {user.class}{user.stream ? ` · ${user.stream}` : ''}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900">{getGreeting()}</h1>
          <p className="text-[#6B7280] mt-1 text-sm">Pick a subject and begin your session.</p>
        </motion.div>

        {subjects.length === 0 ? (
          <div className="text-center py-16 text-[#6B7280]">
            <p className="text-sm">No subjects found. Please complete onboarding.</p>
            <button
              onClick={() => navigate('/onboarding')}
              className="mt-4 text-[#8B5CF6] text-sm font-medium hover:underline"
            >
              Go to Onboarding
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="subjects-grid">
            {subjects.map((subject, index) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
                isActive={index < 2}
                index={index}
                onStartSession={() => handleStartSession(subject)}
                onJoinEarlyAccess={() => setModalOpen(true)}
              />
            ))}
          </div>
        )}
      </div>

      <EarlyAccessModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </Layout>
  );
}
