import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Eye, HelpCircle, AlertCircle, BookOpen, Lock } from 'lucide-react';
import { SESSION_MOCK } from '@/data/mockData';
import Logo from '@/components/Logo';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
const TABS = ['Learn', 'Test', 'Doubt'];

/* ── Learn Window ──────────────────────────────────── */
function ExplanationBlock({ block }) {
  return (
    <div data-testid="block-explanation" className="bg-white border border-[#E5E7EB] rounded-xl p-5">
      <p className="text-xs font-medium uppercase tracking-widest text-[#8B5CF6] mb-2">Concept</p>
      <h3 className="text-base font-semibold text-gray-900 mb-2">{block.title}</h3>
      <p className="text-sm text-[#374151] leading-relaxed">{block.content}</p>
    </div>
  );
}

function VisualBlock({ block }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <div data-testid="block-visual" className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-5">
      <div className="flex items-center gap-2 mb-2">
        <Eye size={14} className="text-[#6B7280]" strokeWidth={1.5} />
        <p className="text-xs font-medium uppercase tracking-widest text-[#6B7280]">Visual Moment</p>
      </div>
      <h3 className="text-base font-semibold text-gray-900 mb-3">{block.title}</h3>
      {!revealed ? (
        <button
          data-testid="reveal-visual-btn"
          onClick={() => setRevealed(true)}
          className="text-sm text-[#8B5CF6] border border-[#8B5CF6]/30 hover:bg-[#8B5CF6]/5 px-4 py-2 rounded-lg font-medium transition-colors duration-150"
        >
          {block.trigger}
        </button>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            data-testid="visual-placeholder"
            className="relative w-full rounded-xl overflow-hidden border-2 border-[#8B5CF6]/20 bg-[#8B5CF6]/5 mb-3"
            style={{ paddingBottom: '56.25%' }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-sm font-medium text-[#8B5CF6]/50">Visual will appear here</p>
            </div>
          </div>
          <p className="text-sm text-[#374151] leading-relaxed">{block.description}</p>
        </motion.div>
      )}
    </div>
  );
}

function PredictionBlock({ block }) {
  return (
    <div data-testid="block-prediction" className="bg-white border border-[#E5E7EB] rounded-xl p-5">
      <div className="flex items-center gap-2 mb-2">
        <HelpCircle size={14} className="text-[#F97316]" strokeWidth={1.5} />
        <p className="text-xs font-medium uppercase tracking-widest text-[#F97316]">Predict</p>
      </div>
      <p className="text-sm font-semibold text-gray-900 mb-3">{block.question}</p>
      <p className="text-xs text-[#6B7280] bg-gray-50 rounded-lg px-3 py-2 border border-gray-100">
        Hint: {block.hint}
      </p>
    </div>
  );
}

function ExamSignalBlock({ block }) {
  return (
    <div data-testid="block-exam-signal" className="bg-[#dcfce7] border border-[#86efac] rounded-xl p-5">
      <div className="flex items-center gap-2 mb-2">
        <span className="bg-[#22C55E] text-white text-xs font-semibold px-2.5 py-0.5 rounded-full" data-testid="exam-signal-badge">
          Exam Signal
        </span>
      </div>
      <p className="text-sm font-semibold text-gray-900 mb-1">{block.title}</p>
      <p className="text-sm text-[#374151] leading-relaxed">{block.content}</p>
    </div>
  );
}

function LearnWindow({ blockIndex, onNextBlock, onReadyForTest }) {
  const { learn } = SESSION_MOCK;
  const blocks = learn.blocks;
  const block = blocks[blockIndex];
  const isLastBlock = blockIndex === blocks.length - 1;
  const progress = Math.round(((blockIndex + 1) / blocks.length) * 100);

  return (
    <div className="flex flex-col h-full" data-testid="learn-window">
      <div className="p-5 border-b border-[#E5E7EB] bg-white">
        <p className="text-xs font-medium uppercase tracking-widest text-[#6B7280] mb-0.5">Learn</p>
        <h2 className="text-base font-semibold text-gray-900">{SESSION_MOCK.topic}</h2>
        <p className="text-xs text-[#6B7280]">{SESSION_MOCK.chapter}</p>
      </div>

      <div className="flex-1 overflow-y-auto p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={blockIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            {block.type === 'explanation_segment' && <ExplanationBlock block={block} />}
            {block.type === 'visual_moment' && <VisualBlock block={block} />}
            {block.type === 'prediction_prompt' && <PredictionBlock block={block} />}
            {block.type === 'exam_signal' && <ExamSignalBlock block={block} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Learn progress */}
      <div className="px-5 py-3 border-t border-[#E5E7EB] bg-white">
        <div className="flex justify-between text-xs text-[#6B7280] mb-1.5">
          <span>Learn Progress</span>
          <span>{blockIndex + 1} / {blocks.length}</span>
        </div>
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#8B5CF6] rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
            data-testid="learn-progress-bar"
          />
        </div>
      </div>

      <div className="px-5 pb-5">
        {!isLastBlock ? (
          <button
            data-testid="next-block-btn"
            onClick={onNextBlock}
            className="w-full bg-[#F97316] hover:bg-orange-600 text-white py-3 rounded-lg text-sm font-medium transition-colors duration-150 active:scale-95"
          >
            Next Block →
          </button>
        ) : (
          <button
            data-testid="ready-for-test-btn"
            onClick={onReadyForTest}
            className="w-full bg-[#F97316] hover:bg-orange-600 text-white py-3 rounded-lg text-sm font-medium transition-colors duration-150 active:scale-95"
          >
            Ready for Test
          </button>
        )}
      </div>
    </div>
  );
}

/* ── Test Window ────────────────────────────────────── */
function MCQCard({ q, index }) {
  const [selected, setSelected] = useState(null);
  return (
    <div data-testid={`mcq-${q.id}`} className="bg-white border border-[#E5E7EB] rounded-xl p-5">
      <p className="text-xs font-medium uppercase tracking-widest text-[#6B7280] mb-2">MCQ {index + 1}</p>
      <p className="text-sm font-semibold text-gray-900 mb-4 leading-relaxed">{q.question}</p>
      <div className="space-y-2">
        {q.options.map((opt, i) => (
          <button
            key={i}
            data-testid={`mcq-${q.id}-option-${i}`}
            onClick={() => setSelected(i)}
            className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-colors duration-150 ${
              selected === i
                ? 'border-[#8B5CF6] bg-[#8B5CF6]/5 text-[#8B5CF6] font-medium'
                : 'border-[#E5E7EB] text-[#374151] hover:border-gray-300'
            }`}
          >
            <span className="font-medium mr-2 text-[#6B7280]">{String.fromCharCode(65 + i)}.</span> {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function TestWindow({ onSubmitTest }) {
  const { test } = SESSION_MOCK;
  return (
    <div className="flex flex-col h-full" data-testid="test-window">
      <div className="p-5 border-b border-[#E5E7EB] bg-white">
        <p className="text-xs font-medium uppercase tracking-widest text-[#6B7280] mb-0.5">Test</p>
        <h2 className="text-base font-semibold text-gray-900">Practice Questions</h2>
        <p className="text-xs text-[#6B7280]">{test.mcqs.length} MCQs · {test.descriptive.length} Descriptive</p>
      </div>
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#6B7280] mb-3">Multiple Choice</p>
          <div className="space-y-4">
            {test.mcqs.map((q, i) => <MCQCard key={q.id} q={q} index={i} />)}
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#6B7280] mb-3">Short Descriptive</p>
          <div className="space-y-4">
            {test.descriptive.map((q) => (
              <div key={q.id} data-testid={`descriptive-${q.id}`} className="bg-white border border-[#E5E7EB] rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-medium uppercase tracking-widest text-[#6B7280]">Descriptive</p>
                  <span className="text-xs bg-gray-100 text-[#6B7280] px-2 py-0.5 rounded-full">{q.marks} marks</span>
                </div>
                <p className="text-sm font-semibold text-gray-900 mb-3 leading-relaxed">{q.question}</p>
                <textarea
                  data-testid={`descriptive-answer-${q.id}`}
                  placeholder="Write your answer here..."
                  rows={4}
                  className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 text-[#374151] placeholder-gray-400 focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] focus:outline-none resize-none transition-colors duration-150"
                />
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs text-center text-gray-400 py-2">AI-powered answer review — coming soon</p>
      </div>
      <div className="p-5 border-t border-[#E5E7EB] bg-white">
        <button
          data-testid="submit-test-btn"
          onClick={onSubmitTest}
          className="w-full bg-[#F97316] hover:bg-orange-600 text-white py-3 rounded-lg text-sm font-medium transition-colors duration-150 active:scale-95"
        >
          Submit Test
        </button>
      </div>
    </div>
  );
}

/* ── Doubt Window ───────────────────────────────────── */
function DoubtWindow() {
  const [doubt, setDoubt] = useState('');
  return (
    <div className="flex flex-col h-full" data-testid="doubt-window">
      <div className="p-5 border-b border-[#E5E7EB] bg-white">
        <p className="text-xs font-medium uppercase tracking-widest text-[#6B7280] mb-0.5">Doubt</p>
        <h2 className="text-base font-semibold text-gray-900">Clarification Area</h2>
        <p className="text-xs text-[#6B7280]">Write what you're unclear about</p>
      </div>
      <div className="flex-1 p-5 flex flex-col">
        <textarea
          data-testid="doubt-input"
          value={doubt}
          onChange={(e) => setDoubt(e.target.value)}
          placeholder="Write your doubt about this topic..."
          className="flex-1 w-full text-sm border border-[#E5E7EB] rounded-xl px-4 py-3 text-[#374151] placeholder-gray-400 focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] focus:outline-none resize-none transition-colors duration-150"
          style={{ minHeight: '200px' }}
        />
        <div className="mt-4 space-y-3">
          <button
            data-testid="submit-doubt-btn"
            disabled
            className="w-full border border-gray-200 text-gray-400 py-2.5 rounded-lg text-sm font-medium cursor-not-allowed"
          >
            Submit Doubt
          </button>
          <p className="text-xs text-center text-gray-400">AI doubt resolution — coming soon</p>
        </div>
      </div>
    </div>
  );
}

/* ── Session Page ──────────────────────────────────── */
function RevisionModal({ open, onClose }) {
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-sm mx-4">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-gray-900">Rapid Revision Mode</DialogTitle>
        </DialogHeader>
        <div className="pt-2 space-y-4">
          <p className="text-sm text-[#6B7280] leading-relaxed">
            Quickly review the most important concepts before an exam — no full sessions needed.
          </p>
          <div className="space-y-2.5">
            {[
              'Board exam signal blocks only',
              'Key definitions and formulas',
              'High-frequency questions by chapter',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] flex-shrink-0" />
                <span className="text-sm text-[#374151]">{item}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 border-t border-gray-100 pt-3">
            Full rapid revision experience — coming soon.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function Session() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Learn');
  const [learnBlockIndex, setLearnBlockIndex] = useState(0);
  const [testUnlocked, setTestUnlocked] = useState(false);
  const [doubtUnlocked, setDoubtUnlocked] = useState(false);
  const [revisionModalOpen, setRevisionModalOpen] = useState(false);
  const subject = searchParams.get('subject') || 'Physics';

  const handleNextBlock = () => setLearnBlockIndex((i) => Math.min(i + 1, SESSION_MOCK.learn.blocks.length - 1));
  const handleReadyForTest = () => { setTestUnlocked(true); setActiveTab('Test'); };
  const handleSubmitTest = () => { setDoubtUnlocked(true); setActiveTab('Doubt'); };
  const getTabUnlocked = (tab) => tab === 'Learn' || (tab === 'Test' && testUnlocked) || (tab === 'Doubt' && doubtUnlocked);

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col" data-testid="session-page">
      {/* Minimal header */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#E5E7EB]">
        <div className="h-14 px-4 flex items-center gap-4">
          <button
            data-testid="session-back-btn"
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-1.5 text-[#6B7280] hover:text-[#374151] transition-colors duration-150"
          >
            <ArrowLeft size={16} strokeWidth={1.5} />
            <span className="text-sm font-medium hidden sm:inline">Dashboard</span>
          </button>
          <div className="h-4 w-px bg-gray-200 hidden sm:block" />
          <div className="flex items-center gap-2">
            <BookOpen size={14} className="text-[#8B5CF6]" strokeWidth={1.5} />
            <span className="text-sm font-semibold text-gray-900">{subject}</span>
            <span className="hidden sm:inline text-xs text-[#6B7280]">— {SESSION_MOCK.topic}</span>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <button
              data-testid="revision-mode-btn"
              onClick={() => setRevisionModalOpen(true)}
              className="hidden sm:flex items-center border border-[#8B5CF6] text-[#8B5CF6] hover:bg-[#8B5CF6]/5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-150"
            >
              Preparing for a Test?
            </button>
            <Logo height={32} showText={false} />
          </div>
        </div>
      </header>

      {/* Mobile: tabs with lock state */}
      <div className="lg:hidden border-b border-[#E5E7EB] bg-white" data-testid="session-tabs-mobile">
        <div className="flex">
          {TABS.map((tab) => {
            const unlocked = getTabUnlocked(tab);
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                data-testid={`tab-${tab.toLowerCase()}`}
                onClick={() => unlocked && setActiveTab(tab)}
                disabled={!unlocked}
                className={`flex-1 py-3 text-sm font-medium border-b-2 flex items-center justify-center gap-1.5 transition-colors duration-150 ${
                  active && unlocked
                    ? 'border-[#8B5CF6] text-[#8B5CF6]'
                    : unlocked
                    ? 'border-transparent text-[#6B7280] hover:text-[#374151]'
                    : 'border-transparent text-gray-300 cursor-not-allowed'
                }`}
              >
                {!unlocked && <Lock size={11} strokeWidth={1.5} />}
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile: single window */}
      <div className="lg:hidden flex-1 overflow-hidden" style={{ height: 'calc(100vh - 7rem)' }}>
        {activeTab === 'Learn' && (
          <LearnWindow
            blockIndex={learnBlockIndex}
            onNextBlock={handleNextBlock}
            onReadyForTest={handleReadyForTest}
          />
        )}
        {activeTab === 'Test' && testUnlocked && <TestWindow onSubmitTest={handleSubmitTest} />}
        {activeTab === 'Doubt' && doubtUnlocked && <DoubtWindow />}
      </div>

      {/* Desktop: 3 columns */}
      <div className="hidden lg:grid lg:grid-cols-3 flex-1 divide-x divide-[#E5E7EB]" style={{ height: 'calc(100vh - 3.5rem)' }}>
        <LearnWindow
          blockIndex={learnBlockIndex}
          onNextBlock={handleNextBlock}
          onReadyForTest={handleReadyForTest}
        />
        <div className="relative">
          <TestWindow onSubmitTest={handleSubmitTest} />
          {!testUnlocked && (
            <div className="absolute inset-0 bg-white/90 flex flex-col items-center justify-center z-10" data-testid="test-locked-overlay">
              <Lock size={20} className="text-gray-300 mb-3" strokeWidth={1.5} />
              <p className="text-sm font-medium text-gray-500">Complete Learn first</p>
              <p className="text-xs text-gray-400 mt-1">Click "Ready for Test" to unlock</p>
            </div>
          )}
        </div>
        <div className="relative">
          <DoubtWindow />
          {!doubtUnlocked && (
            <div className="absolute inset-0 bg-white/90 flex flex-col items-center justify-center z-10" data-testid="doubt-locked-overlay">
              <Lock size={20} className="text-gray-300 mb-3" strokeWidth={1.5} />
              <p className="text-sm font-medium text-gray-500">Complete Test first</p>
              <p className="text-xs text-gray-400 mt-1">Submit test to unlock</p>
            </div>
          )}
        </div>
      </div>

      <RevisionModal open={revisionModalOpen} onClose={() => setRevisionModalOpen(false)} />
    </div>
  );
}
