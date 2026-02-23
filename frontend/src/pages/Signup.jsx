import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import Logo from '@/components/Logo';

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => navigate('/onboarding'), 800);
  };

  const pw = { type: showPw ? 'text' : 'password' };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-sm"
      >
        <div className="flex justify-center mb-8">
          <Logo height={40} showText />
        </div>

        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-8 shadow-sm">
          <h1 className="text-xl font-semibold tracking-tight text-gray-900 mb-1">Create your account</h1>
          <p className="text-sm text-[#6B7280] mb-6">Start your structured study journey.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium uppercase tracking-widest text-[#6B7280] mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="you@example.com"
                required
                data-testid="signup-email-input"
                className="w-full border border-gray-300 focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] focus:outline-none rounded-lg px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 transition-colors duration-150"
              />
            </div>

            <div>
              <label className="block text-xs font-medium uppercase tracking-widest text-[#6B7280] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  {...pw}
                  value={form.password}
                  onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                  placeholder="••••••••"
                  required
                  minLength={8}
                  data-testid="signup-password-input"
                  className="w-full border border-gray-300 focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] focus:outline-none rounded-lg px-3 py-2.5 pr-10 text-sm text-gray-800 placeholder-gray-400 transition-colors duration-150"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  data-testid="signup-toggle-password"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-150"
                >
                  {showPw ? <EyeOff size={15} strokeWidth={1.5} /> : <Eye size={15} strokeWidth={1.5} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium uppercase tracking-widest text-[#6B7280] mb-1.5">
                Confirm Password
              </label>
              <input
                {...pw}
                value={form.confirm}
                onChange={(e) => setForm((f) => ({ ...f, confirm: e.target.value }))}
                placeholder="••••••••"
                required
                data-testid="signup-confirm-password-input"
                className="w-full border border-gray-300 focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] focus:outline-none rounded-lg px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 transition-colors duration-150"
              />
            </div>

            {error && (
              <p data-testid="signup-error-msg" className="text-xs text-red-500 -mt-1">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              data-testid="signup-submit-btn"
              className="w-full bg-[#F97316] hover:bg-orange-600 text-white py-3 rounded-lg text-sm font-medium transition-colors duration-150 active:scale-95 mt-2"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-[#6B7280] mt-6">
          Already have an account?{' '}
          <Link
            to="/login"
            data-testid="signup-to-login-link"
            className="text-[#8B5CF6] font-medium hover:underline"
          >
            Log In
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
