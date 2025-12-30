import React, { useState } from 'react';
import BgImage from '../../../assets/signinup.jpg';
import logo from '../../../assets/logo.png';
import Header from '../../../components/header';

function DigitsStep({ onSubmit, loading }) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const handleOtpChange = (index, value) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        if (nextInput) nextInput.focus();
      }

      if (!value && index > 0) {
        const prevInput = document.getElementById(`otp-${index - 1}`);
        if (prevInput) prevInput.focus();
      }

      if (newOtp.every((digit) => digit !== '') && newOtp.length === 6 && !loading) {
        onSubmit(newOtp.join(''));
      }
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const otpCode = otp.join('');
    if (otpCode.length === 6 && !loading) {
      onSubmit(otpCode);
    }
  };

  return (
    <div
      className="h-screen w-full bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${BgImage})` }}
    >
      <Header />
      <div className="bg-white/70 backdrop-blur-[2px] shadow-xl rounded-xl px-10 py-7 w-[400px] h-auto mt-20">
        <img src={logo} alt="Logo" className="flex mx-auto w-[180px] mb-10" />

        <h3 className="text-center text-lg font-medium text-[#0073b1] mb-6">Incorrect Password</h3>
        <p className="text-center  mb-8 text-gray-600">Enter the digits we sent you by email</p>

        <form onSubmit={handleSubmit}>
          <div className="flex justify-center gap-3 mb-8">
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                inputMode="numeric"
                maxLength="1"
                value={otp[index]}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-12 h-12 text-center text-xl font-semibold border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#0073b1] focus:ring-1 focus:ring-[#0073b1] bg-white"
                required
                disabled={loading}
              />
            ))}
          </div>

          <hr className="mb-6 border-gray-300" />

          <button
            type="submit"
            disabled={otp.join('').length !== 6 || loading}
            className={`w-full py-3 rounded-lg font-medium transition-colors ${
              otp.join('').length === 6 && !loading
                ? 'bg-[#0073b1] text-white cursor-pointer hover:bg-[#005a8c]'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {loading ? 'Verifying...' : 'Verify Code'}
          </button>
        </form>

        <p className="text-center text-sm mt-4 text-gray-500">
          Didn't receive the code?{' '}
          <button
            className="text-[#0073b1] underline cursor-pointer"
            disabled={loading}
            onClick={() => alert('Resend code logic here')}
          >
            Resend
          </button>
        </p>
      </div>
    </div>
  );
}

export default DigitsStep;
