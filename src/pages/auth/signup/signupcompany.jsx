import BgImage from '../../../assets/signinup.jpg';
import logo from '../../../assets/logo.png';
import { Link, useNavigate } from 'react-router-dom'; // Ajout de useNavigate
import { useState, useEffect } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { FaChevronDown } from 'react-icons/fa';
import { apiFetch } from '../../../api/apiFetch'; // Import apiFetch
import Header from '../../../components/header';

function SignupCompany() {
  const navigate = useNavigate(); // Hook pour la navigation
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    legalNumber: '',
    partners: '',
    activitySector: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({
    companyName: '',
    legalNumber: '',
    partners: '',
    activitySector: '',
    email: '',
    password: '',
    confirmPassword: '',
    general: '',
  });

  const [successMessage, setSuccessMessage] = useState('');

  const [activitySectors] = useState([
    'Technology',
    'Finance',
    'Healthcare',
    'Education',
    'Manufacturing',
    'Retail',
    'Construction',
    'Transportation',
    'Energy',
    'Agriculture',
  ]);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@gmail\.com$/;
    return emailRegex.test(email);
  };

  const validateLegalNumber = (number) => {
    const legalRegex = /^[0-9]{8,15}$/;
    return legalRegex.test(number);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }

    if (name === 'password' && formData.confirmPassword && value === formData.confirmPassword) {
      setErrors((prev) => ({ ...prev, confirmPassword: '' }));
    }
    if (name === 'confirmPassword' && formData.password && value === formData.password) {
      setErrors((prev) => ({ ...prev, confirmPassword: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let valid = true;
    const newErrors = {
      companyName: '',
      legalNumber: '',
      partners: '',
      activitySector: '',
      email: '',
      password: '',
      confirmPassword: '',
      general: '',
    };

    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Please enter company name';
      valid = false;
    } else if (formData.companyName.length > 50) {
      newErrors.companyName = 'Company name must be 50 characters or less';
      valid = false;
    }

    if (!formData.legalNumber.trim()) {
      newErrors.legalNumber = 'Please enter legal number';
      valid = false;
    } else if (!validateLegalNumber(formData.legalNumber)) {
      newErrors.legalNumber = 'Legal number must be 8-15 digits';
      valid = false;
    }

    if (!formData.partners.trim()) {
      newErrors.partners = 'Please enter your partners';
      valid = false;
    }

    if (!formData.activitySector) {
      newErrors.activitySector = 'Please select activity sector';
      valid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email';
      valid = false;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Invalid email address';
      valid = false;
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Please enter your password';
      valid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      valid = false;
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Please confirm your password';
      valid = false;
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
      valid = false;
    }

    setErrors(newErrors);

    if (!valid) {
      setSuccessMessage('');
      return;
    }

    try {
      const data = await apiFetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName: formData.companyName,
          legalNumber: formData.legalNumber,
          partners: formData.partners,
          activitySector: formData.activitySector,
          email: formData.email,
          password: formData.password,
        }),
      });

      console.log('Signup successful:', data);
      setSuccessMessage('Company account created successfully!');
      setErrors({
        companyName: '',
        legalNumber: '',
        partners: '',
        activitySector: '',
        email: '',
        password: '',
        confirmPassword: '',
        general: '',
      });

      setFormData({
        companyName: '',
        legalNumber: '',
        partners: '',
        activitySector: '',
        email: '',
        password: '',
        confirmPassword: '',
      });

      // Redirection vers /company/profile après 2 secondes
      setTimeout(() => {
        navigate('/company/profile');
      }, 2000);
    } catch (error) {
      setErrors((prev) => ({ ...prev, general: error.message || 'Signup failed' }));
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
      className="w-full bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${BgImage})` }}
    >
      <Header />
      <div className="bg-white/70 backdrop-blur-[2px] shadow-xl rounded-xl px-10 py-5 w-[450px] h-auto mt-5 mb-5 overflow-y-auto">
        <img src={logo} className="flex mx-auto w-[220px] mb-10" />
        <h2 className="text-center text-2xl text-[#0073b1] font-semibold mb-6 mt-4">
          SIGN UP AS COMPANY
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <input
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Company's name"
                className={`block w-full rounded-lg px-2 py-3 mt-1 bg-white focus:outline-none focus:ring-2 ${
                  errors.companyName
                    ? 'focus:ring-red-500 border border-red-500'
                    : 'focus:ring-[#0073b1]'
                }`}
              />
              {errors.companyName && (
                <p className="text-red-600 text-xs mt-1">{errors.companyName}</p>
              )}
            </div>

            <div>
              <input
                name="legalNumber"
                value={formData.legalNumber}
                onChange={handleChange}
                placeholder="Legal number"
                className={`block w-full rounded-lg px-2 py-3 mt-1 bg-white focus:outline-none focus:ring-2 ${
                  errors.legalNumber
                    ? 'focus:ring-red-500 border border-red-500'
                    : 'focus:ring-[#0073b1]'
                }`}
              />
              {errors.legalNumber && (
                <p className="text-red-600 text-xs mt-1">{errors.legalNumber}</p>
              )}
            </div>
          </div>

          <div className="relative w-full">
            <select
              name="activitySector"
              value={formData.activitySector}
              onChange={handleChange}
              className={`appearance-none block w-full rounded-lg px-2 py-3 mb-4 mt-1 bg-white focus:outline-none focus:ring-2 ${
                errors.activitySector
                  ? 'focus:ring-red-500 border border-red-500'
                  : 'focus:ring-[#0073b1]'
              }`}
            >
              <option value="">Activity's sector</option>
              {activitySectors.map((sector, index) => (
                <option key={index} value={sector}>
                  {sector}
                </option>
              ))}
            </select>
            <div className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-700 pointer-events-none">
              <FaChevronDown size={14} />
            </div>
          </div>
          {errors.activitySector && (
            <p className="text-red-600 text-xs -mt-3 mb-2">{errors.activitySector}</p>
          )}

          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="example@gmail.com"
            type="email"
            className={`block w-full rounded-lg px-2 py-3 mb-4 mt-1 bg-white focus:outline-none focus:ring-2 ${
              errors.email ? 'focus:ring-red-500 border border-red-500' : 'focus:ring-[#0073b1]'
            }`}
          />
          {errors.email && <p className="text-red-600 text-xs -mt-3 mb-2">{errors.email}</p>}

          <div className="relative">
            <input
              name="password"
              type={showPwd ? 'text' : 'password'}
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className={`block w-full rounded-lg px-2 py-3 mb-2 mt-1 bg-white focus:outline-none focus:ring-2 ${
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
          {errors.password && <p className="text-red-600 text-xs mt-1 mb-2">{errors.password}</p>}

          <div className="relative">
            <input
              name="confirmPassword"
              type={showConfirmPwd ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              className={`block w-full rounded-lg px-2 py-3 mb-2 mt-1 bg-white focus:outline-none focus:ring-2 ${
                errors.confirmPassword
                  ? 'focus:ring-red-500 border border-red-500'
                  : 'focus:ring-[#0073b1]'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPwd(!showConfirmPwd)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 font-bold"
            >
              {showConfirmPwd ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="text-red-600 text-xs mt-1 mb-2">{errors.confirmPassword}</p>
          )}

          <button
            type="submit"
            className="w-full bg-[#0073b1] text-white py-3 rounded-lg mt-4 cursor-pointer hover:bg-[#005a8c] transition-colors"
          >
            Sign up
          </button>

          {errors.general && <p className="text-red-600 text-center mt-3">{errors.general}</p>}
          {successMessage && (
            <p className="text-green-600 text-center mt-3 font-semibold">{successMessage}</p>
          )}

          <span className="font-normal text-[12px] flex items-center justify-center gap-1 mt-3 mb-5">
            <span>Already have an account?</span>
            <Link to="/login" className="text-[#0073b1] underline">
              Log in
            </Link>
          </span>
        </form>
      </div>
    </div>
  );
}

export default SignupCompany;
