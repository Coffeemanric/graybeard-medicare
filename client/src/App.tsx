import { useState, useEffect } from 'react';

interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  dob: string;
  zipCode: string;
  medicareClaimNumber: string;
  currentInsurance: string;
  enrollmentStatus: string;
  referralCode: string;
  status: string;
  createdAt: string;
}

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    zipCode: '',
    medicareClaimNumber: '',
    currentInsurance: '',
    enrollmentStatus: 'not_enrolled',
    healthNeeds: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [referralCode, setReferralCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Get referral code from URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref');
    if (ref) {
      setReferralCode(ref);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          referredBy: referralCode || null,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setReferralCode(data.referralCode);
        setSubmitted(true);
      } else {
        setError(data.error || 'Something went wrong');
      }
    } catch (err) {
      setError('Failed to submit form');
    } finally {
      setLoading(false);
    }
  };

  const copyShareLink = () => {
    const url = `${window.location.origin}?ref=${referralCode}`;
    navigator.clipboard.writeText(url);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 max-w-md w-full text-center">
          <div className="text-5xl mb-4">🛡️</div>
          <h2 className="text-2xl font-bold mb-4">Welcome to Graybeard Insurance!</h2>
          <p className="text-gray-300 mb-6">
            A Medicare specialist will contact you within 24 hours to review your options. 
            Meanwhile, share your unique link and earn rewards!
          </p>
          
          <div className="bg-white/5 rounded-lg p-4 mb-4">
            <p className="text-sm text-gray-400 mb-2">Your Referral Link</p>
            <code className="block text-amber-400 text-lg">
              {window.location.origin}?ref={referralCode}
            </code>
          </div>
          
          <button
            onClick={copyShareLink}
            className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-lg transition"
          >
            📋 Copy Link
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 max-w-md w-full">
        {/* Graybeard Insurance Branding */}
        <div className="text-center mb-6">
          <div className="text-4xl mb-2">🛡️</div>
          <h1 className="text-3xl font-bold text-amber-400">Graybeard Insurance</h1>
          <p className="text-gray-400 text-sm mt-1">Medicare Specialists</p>
        </div>

        {referralCode && (
          <div className="bg-amber-500/20 border border-amber-500/30 rounded-lg p-3 mb-4 text-center">
            <span className="text-amber-400">🎁 Referred by a friend!</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1 text-gray-300">Full Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-amber-500 focus:outline-none text-white"
              placeholder="John Smith"
            />
          </div>

          <div>
            <label className="block text-sm mb-1 text-gray-300">Email *</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-amber-500 focus:outline-none text-white"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm mb-1 text-gray-300">Phone *</label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-amber-500 focus:outline-none text-white"
              placeholder="(555) 123-4567"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1 text-gray-300">Date of Birth *</label>
              <input
                type="date"
                required
                value={formData.dob}
                onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-amber-500 focus:outline-none text-white"
              />
            </div>
            <div>
              <label className="block text-sm mb-1 text-gray-300">ZIP Code *</label>
              <input
                type="text"
                required
                maxLength={5}
                value={formData.zipCode}
                onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-amber-500 focus:outline-none text-white"
                placeholder="12345"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-1 text-gray-300">Medicare Claim Number (if have)</label>
            <input
              type="text"
              value={formData.medicareClaimNumber}
              onChange={(e) => setFormData({ ...formData, medicareClaimNumber: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-amber-500 focus:outline-none text-white"
              placeholder="1EGA-TJ-R1234"
            />
          </div>

          <div>
            <label className="block text-sm mb-1 text-gray-300">Current Insurance Status</label>
            <select
              value={formData.enrollmentStatus}
              onChange={(e) => setFormData({ ...formData, enrollmentStatus: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-amber-500 focus:outline-none text-white"
            >
              <option value="not_enrolled">Not Yet Enrolled</option>
              <option value="turning_65">Turning 65 Soon</option>
              <option value="already_enrolled">Already Have Medicare</option>
              <option value="medicare Advantage">Have Medicare Advantage</option>
              <option value="supplement">Have Medigap/Supplement</option>
            </select>
          </div>

          <div>
            <label className="block text-sm mb-1 text-gray-300">Current Insurance (if any)</label>
            <input
              type="text"
              value={formData.currentInsurance}
              onChange={(e) => setFormData({ ...formData, currentInsurance: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-amber-500 focus:outline-none text-white"
              placeholder="e.g., Aetna, BCBS, None"
            />
          </div>

          <div>
            <label className="block text-sm mb-1 text-gray-300">Health Needs (optional)</label>
            <textarea
              value={formData.healthNeeds}
              onChange={(e) => setFormData({ ...formData, healthNeeds: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-amber-500 focus:outline-none text-white"
              placeholder="Any specific health concerns or needs..."
              rows={2}
            />
          </div>

          {error && (
            <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-3 text-red-400">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-gray-500 text-black font-bold py-3 rounded-lg transition"
          >
            {loading ? 'Submitting...' : 'Get My Free Medicare Review →'}
          </button>
          
          <p className="text-xs text-gray-500 text-center">
            🔒 Your information is secure and never shared.
          </p>
        </form>
      </div>
    </div>
  );
}

export default App;