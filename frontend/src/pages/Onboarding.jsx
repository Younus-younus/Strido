import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight, ArrowLeft } from 'lucide-react';
import { SUBJECTS_LIST_BY_STREAM } from '@/data/mockData';
import Logo from '@/components/Logo';

const CLASS_10_SUBJECTS = ['Science', 'Mathematics', 'Social Science', 'English'];

function SelectCard({ label, selected, onSelect, testId }) {
  return (
    <button
      data-testid={testId}
      onClick={onSelect}
      className={`w-full text-left px-5 py-4 rounded-xl border-2 font-medium text-sm transition-colors duration-150 ${
        selected
          ? 'border-[#8B5CF6] bg-[#8B5CF6]/5 text-[#8B5CF6]'
          : 'border-[#E5E7EB] bg-white text-[#374151] hover:border-gray-300'
      }`}
    >
      <div className="flex items-center justify-between">
        <span>{label}</span>
        {selected && <Check size={15} className="text-[#8B5CF6]" />}
      </div>
    </button>
  );
}

function StepBoard({ selected, onSelect }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight text-gray-900 mb-1">Select your board</h2>
      <p className="text-sm text-[#6B7280] mb-7">Choose the educational board you study under.</p>
      <div className="flex flex-col gap-3">
        {['CBSE', 'JKBOSE'].map((b) => (
          <SelectCard key={b} label={b} selected={selected === b} onSelect={() => onSelect(b)} testId={`board-${b.toLowerCase()}`} />
        ))}
      </div>
    </div>
  );
}

function StepClass({ selected, onSelect }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight text-gray-900 mb-1">Select your class</h2>
      <p className="text-sm text-[#6B7280] mb-7">What class are you currently studying in?</p>
      <div className="flex flex-col gap-3">
        {['10', '11', '12'].map((c) => (
          <SelectCard key={c} label={`Class ${c}`} selected={selected === c} onSelect={() => onSelect(c)} testId={`class-${c}`} />
        ))}
      </div>
    </div>
  );
}

function StepStream({ selected, onSelect }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight text-gray-900 mb-1">Select your stream</h2>
      <p className="text-sm text-[#6B7280] mb-7">Choose the stream that matches your study focus.</p>
      <div className="flex flex-col gap-3">
        {['Science', 'Commerce', 'Humanities'].map((s) => (
          <SelectCard key={s} label={s} selected={selected === s} onSelect={() => onSelect(s)} testId={`stream-${s.toLowerCase()}`} />
        ))}
      </div>
    </div>
  );
}

function StepSubjects({ stream, selected, onToggle, privacyAgreed, onPrivacyToggle }) {
  const list = SUBJECTS_LIST_BY_STREAM[stream] || [];
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight text-gray-900 mb-1">Select your subjects</h2>
      <p className="text-sm text-[#6B7280] mb-7">Choose the subjects you want to study in {stream}.</p>
      <div className="flex flex-col gap-3 mb-6">
        {list.map((sub) => {
          const on = selected.includes(sub);
          return (
            <button
              key={sub}
              data-testid={`subject-${sub.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => onToggle(sub)}
              className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-colors duration-150 ${
                on ? 'border-[#8B5CF6] bg-[#8B5CF6]/5' : 'border-[#E5E7EB] bg-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors duration-150 ${on ? 'border-[#8B5CF6] bg-[#8B5CF6]' : 'border-gray-300'}`}>
                  {on && <Check size={11} className="text-white" />}
                </div>
                <span className={`text-sm font-medium ${on ? 'text-[#8B5CF6]' : 'text-[#374151]'}`}>{sub}</span>
              </div>
            </button>
          );
        })}
      </div>
      <div className="flex items-start gap-3">
        <div
          data-testid="privacy-agree-checkbox"
          role="checkbox"
          aria-checked={privacyAgreed}
          onClick={onPrivacyToggle}
          className={`cursor-pointer mt-0.5 w-5 h-5 rounded border-2 flex-shrink-0 flex items-center justify-center transition-colors duration-150 ${privacyAgreed ? 'border-[#8B5CF6] bg-[#8B5CF6]' : 'border-gray-300'}`}
        >
          {privacyAgreed && <Check size={11} className="text-white" />}
        </div>
        <span className="text-sm text-[#6B7280] cursor-pointer" onClick={onPrivacyToggle}>
          I agree to the{' '}
          <Link
            to="/privacy"
            onClick={(e) => e.stopPropagation()}
            className="text-[#8B5CF6] hover:underline"
            data-testid="privacy-policy-link"
          >
            Strido Privacy Policy
          </Link>
        </span>
      </div>
    </div>
  );
}

function StepClass10Confirm({ privacyAgreed, onPrivacyToggle }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight text-gray-900 mb-1">Your subjects</h2>
      <p className="text-sm text-[#6B7280] mb-7">
        Class 10 subjects have been automatically assigned.
      </p>
      <div className="flex flex-col gap-3 mb-6">
        {CLASS_10_SUBJECTS.map((sub) => (
          <div key={sub} className="flex items-center gap-3 px-5 py-4 bg-white border border-[#E5E7EB] rounded-xl">
            <div className="w-5 h-5 rounded bg-[#8B5CF6] flex items-center justify-center flex-shrink-0">
              <Check size={11} className="text-white" />
            </div>
            <span className="text-sm font-medium text-[#374151]">{sub}</span>
          </div>
        ))}
      </div>
      <div className="flex items-start gap-3">
        <div
          data-testid="privacy-agree-checkbox"
          role="checkbox"
          aria-checked={privacyAgreed}
          onClick={onPrivacyToggle}
          className={`cursor-pointer mt-0.5 w-5 h-5 rounded border-2 flex-shrink-0 flex items-center justify-center transition-colors duration-150 ${privacyAgreed ? 'border-[#8B5CF6] bg-[#8B5CF6]' : 'border-gray-300'}`}
        >
          {privacyAgreed && <Check size={11} className="text-white" />}
        </div>
        <span className="text-sm text-[#6B7280] cursor-pointer" onClick={onPrivacyToggle}>
          I agree to the{' '}
          <Link
            to="/privacy"
            onClick={(e) => e.stopPropagation()}
            className="text-[#8B5CF6] hover:underline"
            data-testid="privacy-policy-link"
          >
            Strido Privacy Policy
          </Link>
        </span>
      </div>
    </div>
  );
}

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ board: '', class: '', stream: '', subjects: [], privacyAgreed: false });

  const isClass10 = form.class === '10';
  const STEPS = isClass10 ? ['Board', 'Class', 'Confirm'] : ['Board', 'Class', 'Stream', 'Subjects'];
  const maxSteps = STEPS.length;

  const canProceed = () => {
    if (step === 1) return !!form.board;
    if (step === 2) return !!form.class;
    if (step === 3 && isClass10) return form.privacyAgreed;
    if (step === 3 && !isClass10) return !!form.stream;
    if (step === 4) return form.subjects.length > 0 && form.privacyAgreed;
    return false;
  };

  const handleNext = () => {
    if (step === 2 && isClass10) {
      setForm((f) => ({ ...f, subjects: CLASS_10_SUBJECTS, stream: '' }));
      setStep(3);
      return;
    }
    if (step < maxSteps) { setStep((s) => s + 1); return; }
    const userData = { ...form, ...(isClass10 ? { subjects: CLASS_10_SUBJECTS, stream: '' } : {}) };
    localStorage.setItem('strido_user', JSON.stringify(userData));
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col">
      <div className="px-6 pt-6 pb-0">
        <Logo height={40} showText />
      </div>

      {/* Step progress */}
      <div className="px-6 py-6">
        <div className="flex items-center max-w-md">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-colors duration-200 ${
                  i + 1 < step ? 'bg-[#8B5CF6] text-white' : i + 1 === step ? 'bg-[#8B5CF6] text-white ring-4 ring-[#8B5CF6]/15' : 'bg-gray-200 text-gray-500'
                }`}>
                  {i + 1 < step ? <Check size={13} /> : i + 1}
                </div>
                <span className={`text-xs mt-1 font-medium hidden sm:block ${i + 1 === step ? 'text-[#8B5CF6]' : 'text-gray-400'}`}>{label}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 transition-colors duration-300 ${i + 1 < step ? 'bg-[#8B5CF6]' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 px-6 pb-4 max-w-md w-full mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            {step === 1 && <StepBoard selected={form.board} onSelect={(v) => setForm((f) => ({ ...f, board: v }))} />}
            {step === 2 && <StepClass selected={form.class} onSelect={(v) => setForm((f) => ({ ...f, class: v, subjects: [], stream: '' }))} />}
            {step === 3 && isClass10 && (
              <StepClass10Confirm
                privacyAgreed={form.privacyAgreed}
                onPrivacyToggle={() => setForm((f) => ({ ...f, privacyAgreed: !f.privacyAgreed }))}
              />
            )}
            {step === 3 && !isClass10 && (
              <StepStream selected={form.stream} onSelect={(v) => setForm((f) => ({ ...f, stream: v, subjects: [] }))} />
            )}
            {step === 4 && !isClass10 && (
              <StepSubjects
                stream={form.stream}
                selected={form.subjects}
                onToggle={(sub) => setForm((f) => ({ ...f, subjects: f.subjects.includes(sub) ? f.subjects.filter((s) => s !== sub) : [...f.subjects, sub] }))}
                privacyAgreed={form.privacyAgreed}
                onPrivacyToggle={() => setForm((f) => ({ ...f, privacyAgreed: !f.privacyAgreed }))}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation buttons */}
      <div className="px-6 pb-8 pt-4 flex justify-between items-center max-w-md w-full mx-auto">
        {step > 1 ? (
          <button
            data-testid="onboarding-back-btn"
            onClick={() => setStep((s) => s - 1)}
            className="flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#374151] font-medium py-2.5 px-4 rounded-lg transition-colors duration-150"
          >
            <ArrowLeft size={15} />
            Back
          </button>
        ) : <div />}
        <button
          data-testid="onboarding-next-btn"
          onClick={handleNext}
          disabled={!canProceed()}
          className={`flex items-center gap-2 py-2.5 px-6 rounded-lg text-sm font-medium transition-all duration-150 ${
            canProceed()
              ? 'bg-[#F97316] hover:bg-orange-600 text-white active:scale-95'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {step === maxSteps ? 'Get Started' : 'Next'}
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
