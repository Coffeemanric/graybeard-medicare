import { useState, useEffect } from 'react';

interface Lead {
  id: number;
  name: string;
  email: string;
  referralCode: string;
  status: string;
}

function App() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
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
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold mb-4">You're In!</h2>
          <p className="text-gray-300 mb-6">
            Check your inbox for next steps. Meanwhile, share your unique link and earn rewards!
          </p>
          
          <div className="bg-white/5 rounded-lg p-4 mb-4">
            <p className="text-sm text-gray-400 mb-2">Your Referral Link</p>
            <code className="block text-green-400 text-lg">
              {window.location.origin}?ref={referralCode}
            </code>
          </div>
          
          <button
            onClick={copyShareLink}
            className="w-full bg-green-500 hover:bg-green-600 text-black font-bold py-3 rounded-lg transition"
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
        <h1 className="text-3xl font-bold text-center mb-2">Get Started</h1>
        <p className="text-gray-400 text-center mb-6">
          Join our next event and start building your future
        </p>

        {referralCode && (
          <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-3 mb-4 text-center">
            <span className="text-green-400">🎁 Referred by a friend!</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-green-500 focus:outline-none"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Email *</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-green-500 focus:outline-none"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Phone (optional)</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-green-500 focus:outline-none"
              placeholder="(555) 123-4567"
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
            className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-500 text-black font-bold py-3 rounded-lg transition"
          >
            {loading ? 'Submitting...' : 'Sign Up →'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;