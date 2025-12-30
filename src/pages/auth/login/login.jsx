import Header from '../../../components/header';
import BgImage from '../../../assets/signinup.jpg';
import logo from '../../../assets/logo.png';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../../../api/apiFetch';

function Login() {
  const navigate = useNavigate();
  const [showPwd, setShowPwd] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '', general: '' });
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false); // Ajout pour gérer le chargement

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@gmail\.com$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    let valid = true;
    const newErrors = { email: '', password: '', general: '' };

    if (!email.trim()) {
      newErrors.email = 'Please enter your email';
      valid = false;
    } else if (!validateEmail(email)) {
      newErrors.email = 'Invalid email address';
      valid = false;
    }

    if (!password.trim()) {
      newErrors.password = 'Please enter your password';
      valid = false;
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      valid = false;
    }

    setErrors(newErrors);

   if (valid) {
     apiFetch('https://jsonplaceholder.typicode.com/posts', {
       method: 'POST',
       headers: {
         'Content-Type': 'application/json',
       },
       body: JSON.stringify({ email, password }),
     })
       .then((data) => {
         console.log('Login successful:', data);
         setSuccessMessage('Login successful!');
         setErrors({ email: '', password: '', general: '' });

         setTimeout(() => {
           navigate('/dashboard');
         }, 2000);
       })
       .catch((error) => {
         setErrors((prev) => ({ ...prev, general: error.message || 'Login failed' }));
         setSuccessMessage('');
       })
       .finally(() => {
         setLoading(false);
       });
   } else {
     setLoading(false);
     setSuccessMessage('');
   }
  };

  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(''), 2000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  return (
    <div
      className="h-screen w-full bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${BgImage})` }}
    >
      <Header />
      <div className="bg-white/70 backdrop-blur-[2px] shadow-xl rounded-xl px-10 py-5 w-[400px] h-auto mt-20">
        <img src={logo} className="flex mx-auto w-[220px]" />
        <h2 className="text-center text-2xl text-[#0073b1] font-semibold mb-8 mt-4">LOGIN</h2>
        <form onSubmit={handleSubmit}>
          <label className="ml-2">Email</label>
          <input
            autoComplete="new-email"
            placeholder="example@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            className={`block w-full rounded-lg px-2 py-3 mb-4 mt-2 bg-white focus:outline-none focus:ring-2 ${
              errors.email ? 'focus:ring-red-500 border border-red-500' : 'focus:ring-[#0073b1]'
            }`}
          />

          {errors.email && <p className="text-red-600 text-sm mb-2">{errors.email}</p>}

          <label className="ml-2">Password</label>
          <div className="relative">
            <input
              autoComplete="new-password"
              type={showPwd ? 'text' : 'password'}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`block w-full rounded-lg px-2 py-3 mb-2 mt-2 bg-white focus:outline-none focus:ring-2 ${
                errors.password
                  ? 'focus:ring-red-500 border border-red-500'
                  : 'focus:ring-[#0073b1]'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPwd(!showPwd)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 font-bold"
            >
              {showPwd ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          </div>
          {errors.password && <p className="text-red-600 text-sm mb-2">{errors.password}</p>}

          <Link
            to="/forgot-password"
            className="font-light text-[#0073b1] text-[12px] flex justify-end mb-4"
          >
            Forgot Password?
          </Link>

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-[#0073b1] text-white py-2 rounded-lg mt-3 ${
              loading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer hover:bg-[#005a8c]'
            } transition-colors`}
          >
            {loading ? 'Logging in...' : 'Log in'}
          </button>

          {errors.general && <p className="text-red-600 text-center mt-3">{errors.general}</p>}
          {successMessage && (
            <p className="text-green-600 text-center mt-3 font-semibold">{successMessage}</p>
          )}

          <span className="font-normal text-[12px] flex items-center justify-center gap-1 mt-2 mb-7">
            <span>Don't have an account?</span>
            <Link to="/signupdropdown" className="text-blue-600 underline">
              Signup
            </Link>
          </span>
        </form>
      </div>
    </div>
  );
}

export default Login;
