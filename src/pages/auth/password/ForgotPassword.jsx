import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BgImage from '../../../assets/signinup.jpg';
import logo from '../../../assets/logo.png';
import { apiFetch } from '../../../api/apiFetch';
import EmailStep from './emailStep';
import DigitsStep from './DigitsStep';
import NewPasswordStep from './NewPasswordStep';
import Header from "../../../components/header"

function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: New Password
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await apiFetch('/api/auth/request-reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      setStep(2);
    } catch (err) {
      setError(err.message || 'Failed to send reset code');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = async (otpCode) => {
    setLoading(true);
    setError('');
    try {
      await apiFetch('/api/auth/verify-reset-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code: otpCode }),
      });
      setStep(3);
    } catch (err) {
      setError(err.message || 'Invalid or expired code');
    } finally {
      setLoading(false);
    }
  };

  const handleNewPasswordSubmit = async (newPassword) => {
    setLoading(true);
    setError('');
    try {
      await apiFetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: newPassword }),
      });
      navigate('/login');
    } catch (err) {
      setError(err.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="h-screen w-full bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${BgImage})` }}
    >
      <Header />
      <div className="bg-white/70 backdrop-blur-[2px] shadow-xl rounded-xl px-10 py-7 w-[400px] h-auto mt-0">
        <img src={logo} alt="Logo" className="flex mx-auto w-[180px] mb-10" />
        {error && <p className="text-red-600 text-center mb-3">{error}</p>}
        {step === 1 && (
          <EmailStep
            email={email}
            setEmail={setEmail}
            onSubmit={handleEmailSubmit}
            loading={loading}
          />
        )}
        {step === 2 && <DigitsStep onSubmit={handleOtpSubmit} loading={loading} />}
        {step === 3 && <NewPasswordStep onSubmit={handleNewPasswordSubmit} loading={loading} />}
        <p className="text-center text-sm mt-5 font-light">
          <button
            onClick={() => navigate('/login')}
            className="text-[#0073b1] underline cursor-pointer"
          >
            Back to Login
          </button>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;

// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import BgImage from '../../../assets/signinup.jpg';
// import logo from '../../../assets/logo.png';
// import { apiFetch } from '../../../api/apiFetch';

// function ForgotPassword() {
//   const navigate = useNavigate();
//   const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: New Password
//   const [email, setEmail] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleEmailSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');
//     try {
//       // Exemple POST, à adapter selon ton API
//       await apiFetch('/api/auth/request-reset-password', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email }),
//       });
//       setStep(2);
//     } catch (err) {
//       setError(err.message || 'Failed to send reset code');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Étape 2 : Vérification OTP
//   const handleOtpSubmit = async (otpCode) => {
//     setLoading(true);
//     setError('');
//     try {
//       await apiFetch('/api/auth/verify-reset-code', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, code: otpCode }),
//       });
//       setStep(3);
//     } catch (err) {
//       setError(err.message || 'Invalid or expired code');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Étape 3 : Reset mot de passe
//   const handleNewPasswordSubmit = async (newPassword) => {
//     setLoading(true);
//     setError('');
//     try {
//       await apiFetch('/api/auth/reset-password', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password: newPassword }),
//       });
//       navigate('/login');
//     } catch (err) {
//       setError(err.message || 'Failed to reset password');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div
//       className="h-screen w-full bg-cover bg-center flex items-center justify-center"
//       style={{ backgroundImage: `url(${BgImage})` }}
//     >
//       <div className="bg-white/70 backdrop-blur-[2px] shadow-xl rounded-xl px-10 py-7 w-[400px] h-auto mt-0">
//         <img src={logo} alt="Logo" className="flex mx-auto w-[180px] mb-10" />

//         {error && <p className="text-red-600 text-center mb-3">{error}</p>}

//         {step === 1 && (
//           <EmailStep
//             email={email}
//             setEmail={setEmail}
//             onSubmit={handleEmailSubmit}
//             loading={loading}
//           />
//         )}

//         {step === 2 && <OtpStep onSubmit={handleOtpSubmit} loading={loading} />}

//         {step === 3 && <NewPasswordStep onSubmit={handleNewPasswordSubmit} loading={loading} />}

//         <p className="text-center text-sm mt-5 font-light">
//           <button
//             onClick={() => navigate('/login')}
//             className="text-[#0073b1] underline cursor-pointer"
//           >
//             Back to Login
//           </button>
//         </p>
//       </div>
//     </div>
//   );
// }

// // EmailStep avec gestion du loading
// function EmailStep({ email, setEmail, onSubmit, loading }) {
//   return (
//     <>
//       <h2 className="text-center text-[#0073b1] font-semibold text-xl mb-4">Reset Password</h2>

//       <p className="text-center text-gray-600 mb-6">Enter your email to receive a reset code</p>

//       <form onSubmit={onSubmit}>
//         <label className="ml-2 block mb-2">Email Address</label>
//         <input
//           type="email"
//           placeholder="example@gmail.com"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           className="block w-full rounded-lg px-3 py-3 mb-5 bg-white focus:outline-none focus:ring-2 focus:ring-[#0073b1]"
//           required
//           disabled={loading}
//         />

//         <button
//           type="submit"
//           disabled={loading}
//           className={`w-full bg-[#0073b1] text-white py-3 rounded-lg cursor-pointer transition-colors ${
//             loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-[#005a8c]'
//           }`}
//         >
//           {loading ? 'Sending...' : 'Send Reset Code'}
//         </button>
//       </form>
//     </>
//   );
// }

// // OtpStep avec gestion loading désactivant le formulaire
// function OtpStep({ onSubmit, loading }) {
//   const [otp, setOtp] = useState(['', '', '', '', '', '']);

//   const handleOtpChange = (index, value) => {
//     if (value.length <= 1 && /^\d*$/.test(value)) {
//       const newOtp = [...otp];
//       newOtp[index] = value;
//       setOtp(newOtp);

//       if (value && index < 5) {
//         const nextInput = document.getElementById(`otp-${index + 1}`);
//         if (nextInput) nextInput.focus();
//       }

//       if (!value && index > 0) {
//         const prevInput = document.getElementById(`otp-${index - 1}`);
//         if (prevInput) prevInput.focus();
//       }

//       if (newOtp.every((digit) => digit !== '') && newOtp.length === 6 && !loading) {
//         onSubmit(newOtp.join(''));
//       }
//     }
//   };

//   const handleKeyDown = (index, e) => {
//     if (e.key === 'Backspace' && !otp[index] && index > 0) {
//       const prevInput = document.getElementById(`otp-${index - 1}`);
//       if (prevInput) prevInput.focus();
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const otpCode = otp.join('');
//     if (otpCode.length === 6 && !loading) {
//       onSubmit(otpCode);
//     }
//   };

//   return (
//     <>
//       <h2 className="text-center text-[#0073b1] font-semibold text-xl mb-2">Dr-stagiaire</h2>

//       <p className="text-center text-sm text-gray-600 mb-6">
//         <span className="text-red-500 font-medium">Virus user:</span> 0.1% reported
//       </p>

//       <h3 className="text-center text-lg font-medium text-gray-800 mb-6">Incorrect Password</h3>

//       <p className="text-center text-gray-600 mb-8">Enter the digits we sent you by email</p>

//       <form onSubmit={handleSubmit}>
//         <div className="flex justify-center gap-3 mb-8">
//           {[0, 1, 2, 3, 4, 5].map((index) => (
//             <input
//               key={index}
//               id={`otp-${index}`}
//               type="text"
//               inputMode="numeric"
//               maxLength="1"
//               value={otp[index]}
//               onChange={(e) => handleOtpChange(index, e.target.value)}
//               onKeyDown={(e) => handleKeyDown(index, e)}
//               className="w-12 h-12 text-center text-xl font-semibold border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#0073b1] focus:ring-1 focus:ring-[#0073b1] bg-white"
//               required
//               disabled={loading}
//             />
//           ))}
//         </div>

//         <hr className="mb-6 border-gray-300" />

//         <button
//           type="submit"
//           disabled={otp.join('').length !== 6 || loading}
//           className={`w-full py-3 rounded-lg font-medium transition-colors ${
//             otp.join('').length === 6 && !loading
//               ? 'bg-[#0073b1] text-white cursor-pointer hover:bg-[#005a8c]'
//               : 'bg-gray-300 text-gray-500 cursor-not-allowed'
//           }`}
//         >
//           {loading ? 'Verifying...' : 'Verify Code'}
//         </button>
//       </form>

//       <p className="text-center text-sm mt-4 text-gray-500">
//         Didn't receive the code?{' '}
//         <button
//           className="text-[#0073b1] underline cursor-pointer"
//           disabled={loading}
//           onClick={() => alert('Resend code logic here')}
//         >
//           Resend
//         </button>
//       </p>
//     </>
//   );
// }

// // NewPasswordStep avec gestion loading
// function NewPasswordStep({ onSubmit, loading }) {
//   const [showPwd, setShowPwd] = useState(false);
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [error, setError] = useState('');

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (password.length < 6) {
//       setError('Password must be at least 6 characters');
//       return;
//     }

//     if (password !== confirmPassword) {
//       setError('Passwords do not match');
//       return;
//     }

//     setError('');
//     onSubmit(password);
//   };

//   return (
//     <>
//       <h2 className="text-center text-[#0073b1] font-semibold text-xl mb-4">Create New Password</h2>

//       <form onSubmit={handleSubmit}>
//         <label className="ml-2 block mb-2">New Password</label>
//         <div className="relative mb-4">
//           <input
//             type={showPwd ? 'text' : 'password'}
//             placeholder="Enter new password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="block w-full rounded-lg px-3 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-[#0073b1]"
//             required
//             disabled={loading}
//           />
//           <button
//             type="button"
//             onClick={() => setShowPwd(!showPwd)}
//             className="absolute right-3 top-1/2 transform -translate-y-1/2 font-bold"
//             disabled={loading}
//           >
//             {showPwd ? '🙈' : '👁️'}
//           </button>
//         </div>

//         <label className="ml-2 block mb-2">Confirm Password</label>
//         <div className="relative mb-5">
//           <input
//             type={showPwd ? 'text' : 'password'}
//             placeholder="Confirm new password"
//             value={confirmPassword}
//             onChange={(e) => setConfirmPassword(e.target.value)}
//             className="block w-full rounded-lg px-3 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-[#0073b1]"
//             required
//             disabled={loading}
//           />
//         </div>

//         {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

//         <button
//           type="submit"
//           className="w-full bg-[#0073b1] text-white py-3 rounded-lg cursor-pointer hover:bg-[#005a8c] transition-colors"
//           disabled={loading}
//         >
//           {loading ? 'Resetting...' : 'Reset Password'}
//         </button>
//       </form>
//     </>
//   );
// }

// export default ForgotPassword;
