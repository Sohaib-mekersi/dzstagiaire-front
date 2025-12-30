import React from 'react';

function EmailStep({ email, setEmail, onSubmit, loading }) {
  return (
    <>
      <h2 className="text-center text-[#0073b1] font-semibold text-xl mb-4">Reset Password</h2>
      <p className="text-center text-gray-600 mb-6">Enter your email to receive a reset code</p>
      <form onSubmit={onSubmit}>
        <label className="ml-2 block mb-2">Email Address</label>
        <input
          type="email"
          placeholder="example@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="block w-full rounded-lg px-3 py-3 mb-5 bg-white focus:outline-none focus:ring-2 focus:ring-[#0073b1]"
          required
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading}
          className={`w-full bg-[#0073b1] text-white py-3 rounded-lg cursor-pointer transition-colors ${
            loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-[#005a8c]'
          }`}
        >
          {loading ? 'Sending...' : 'Send Reset Code'}
        </button>
      </form>
    </>
  );
}

export default EmailStep;
