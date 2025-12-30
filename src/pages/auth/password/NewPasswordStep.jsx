import React, { useState } from 'react';
import BgImage from '../../../assets/signinup.jpg';
import logo from '../../../assets/logo.png';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import Header from '../../../components/header';

function NewPasswordStep({ onSubmit, loading }) {
  const [showPwd, setShowPwd] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setError('');
    onSubmit(password);
  };

  return (
    <div
      className="h-screen w-full bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${BgImage})` }}
    >
      <Header />
      <div className="bg-white/70 backdrop-blur-[2px] shadow-xl rounded-xl px-10 py-7 w-[400px] h-auto mt-0">
        <img src={logo} alt="Logo" className="flex mx-auto w-[180px] mb-10" />

        <h2 className="text-center text-[#0073b1] font-semibold text-xl mb-4">
          Create New Password
        </h2>

        <form onSubmit={handleSubmit}>
          <label className="ml-2 block mb-2">New Password</label>
          <div className="relative mb-4">
            <input
              type={showPwd ? 'text' : 'password'}
              placeholder="Enter new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="block w-full rounded-lg px-3 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-[#0073b1]"
              required
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => setShowPwd(!showPwd)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600"
              disabled={loading}
              aria-label={showPwd ? 'Hide password' : 'Show password'}
            >
              {showPwd ? <FiEyeOff size={20} /> : <FiEye size={20} />}
            </button>
          </div>

          <label className="ml-2 block mb-2">Confirm Password</label>
          <div className="relative mb-5">
            <input
              type={showPwd ? 'text' : 'password'}
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="block w-full rounded-lg px-3 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-[#0073b1]"
              required
              disabled={loading}
            />
          </div>

          {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

          <button
            type="submit"
            className="w-full bg-[#0073b1] text-white py-3 rounded-lg cursor-pointer hover:bg-[#005a8c] transition-colors"
            disabled={loading}
          >
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default NewPasswordStep;
