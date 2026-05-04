import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { superAdminLogin, superAdminVerifyOTP, getSuperAdminMaskedEmail } from '../services/api';
import OTPInput from '../components/OTPInput';

const SuperAdminLoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [maskedEmail, setMaskedEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('password'); // 'password' | 'otp' | 'blocked'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [attemptsRemaining, setAttemptsRemaining] = useState(null);
  const [countdown, setCountdown] = useState(120);
  const timerRef = useRef(null);

  useEffect(() => {
    getSuperAdminMaskedEmail()
      .then(({ data }) => setMaskedEmail(data.maskedEmail))
      .catch(() => setMaskedEmail('s*****@inspra.ai'));
  }, []);

  useEffect(() => {
    if (step === 'otp' && countdown > 0) {
      timerRef.current = setInterval(() => setCountdown(c => c - 1), 1000);
      return () => clearInterval(timerRef.current);
    }
  }, [step, countdown > 0]);

  const formatTime = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await superAdminLogin(password);
      setStep('otp');
      setCountdown(120);
    } catch (err) {
      const data = err.response?.data;
      if (data?.blocked) {
        setStep('blocked');
        setError(data.message);
      } else {
        setError(data?.message || 'Login failed.');
        if (data?.attemptsRemaining !== undefined) {
          setAttemptsRemaining(data.attemptsRemaining);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const handleOTPVerify = async () => {
    if (otp.length < 6) { setError('Enter 6-digit OTP.'); return; }
    setError('');
    setLoading(true);
    try {
      const { data } = await superAdminVerifyOTP(otp);
      login(data.token, data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'OTP verification failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-gray-900 to-slate-950 flex items-center justify-center p-4">
      <div className="glass-card rounded-2xl p-8 w-full max-w-md fade-in border-purple-500/10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
            <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">Super Admin Access</h1>
          <p className="text-slate-500 text-sm">Restricted area - authorized personnel only</p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">{error}</div>
        )}

        {step === 'password' && (
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
              <input
                type="text"
                disabled
                value={maskedEmail || 'Loading...'}
                className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-500 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-slate-800/80 border border-slate-600 text-white placeholder-slate-500 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all pr-12"
                  placeholder="Enter password"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200">
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L6.59 6.59m7.532 7.532l3.29 3.29M3 3l18 18" /></svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  )}
                </button>
              </div>
            </div>
            {attemptsRemaining !== null && (
              <p className="text-xs text-amber-400 text-center">{attemptsRemaining} attempts remaining before lockout.</p>
            )}
            <button type="submit" disabled={loading} className="w-full py-3 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-medium transition-all disabled:opacity-50 flex items-center justify-center gap-2">
              {loading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
              {loading ? 'Verifying...' : 'Login'}
            </button>
          </form>
        )}

        {step === 'otp' && (
          <div className="space-y-4">
            <p className="text-sm text-slate-400 text-center">Enter the OTP sent to your email</p>
            <OTPInput onComplete={setOtp} />
            <p className="text-sm text-center text-slate-500">OTP expires in <span className="text-purple-400 font-mono">{formatTime(countdown)}</span></p>
            <button onClick={handleOTPVerify} disabled={loading} className="w-full py-3 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-medium transition-all disabled:opacity-50 flex items-center justify-center gap-2">
              {loading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
              Verify OTP
            </button>
          </div>
        )}

        {step === 'blocked' && (
          <div className="text-center py-4">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/10 flex items-center justify-center">
              <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <p className="text-red-400 font-medium">Account Locked</p>
            <p className="text-sm text-slate-500 mt-1">Try again after 24 hours.</p>
          </div>
        )}

        <p className="text-center text-sm text-slate-400 mt-6">
          <Link to="/login" className="text-blue-400 hover:text-blue-300 transition-colors">&larr; Back to Login</Link>
        </p>
      </div>
    </div>
  );
};

export default SuperAdminLoginPage;
