import BgImage from '../../../assets/signinup.jpg';
import logo from '../../../assets/logo.png';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { FaChevronDown } from 'react-icons/fa';
import { apiFetch } from '../../../api/apiFetch'; // <-- Import de la fonction apiFetch
import Header from '../../../components/header';
import { useNavigate } from 'react-router-dom';

function SignupStudent() {
  const navigate = useNavigate();
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    university: '',
    speciality: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({
    firstName: '',
    lastName: '',
    university: '',
    speciality: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
    general: '',
  });

  const [successMessage, setSuccessMessage] = useState('');
  const [universities] = useState([
    'University of Algiers',
    'University of Science and Technology',
    'Polytechnic School',
    'Medical University',
    'Technical Institute',
  ]);

  const [specialities] = useState([
    'Computer Science',
    'Electrical Engineering',
    'Mechanical Engineering',
    'Medicine',
    'Business Administration',
    'Civil Engineering',
  ]);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@gmail\.com$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone);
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
      firstName: '',
      lastName: '',
      university: '',
      speciality: '',
      phone: '',
      email: '',
      password: '',
      confirmPassword: '',
      general: '',
    };

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'Please enter your first name';
      valid = false;
    } else if (formData.firstName.length > 15) {
      newErrors.firstName = 'First name must be 15 characters or less';
      valid = false;
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Please enter your last name';
      valid = false;
    } else if (formData.lastName.length > 15) {
      newErrors.lastName = 'Last name must be 15 characters or less';
      valid = false;
    }

    if (!formData.university) {
      newErrors.university = 'Please select your university/school';
      valid = false;
    }

    if (!formData.speciality) {
      newErrors.speciality = 'Please select your speciality';
      valid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your phone number';
      valid = false;
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Phone number must be 10 digits';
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
          firstName: formData.firstName,
          lastName: formData.lastName,
          university: formData.university,
          speciality: formData.speciality,
          phone: formData.phone,
          email: formData.email,
          password: formData.password,
        }),
      });

      console.log('Signup successful:', data);
      localStorage.setItem(
        'studentProfile',
        JSON.stringify({
          fullName: `${formData.firstName} ${formData.lastName}`,
          specialty: formData.speciality,
          email: formData.email,
          phone: formData.phone,
          location: 'Algeria',
          about: '',
          university: formData.university,
          socials: {
            facebook: '',
            instagram: '',
            twitter: '',
            linkedin: '',
            website: '',
          },
        })
      );

      setTimeout(() => {
        navigate('/student/profile');
      }, 1000);

      setSuccessMessage('Account created successfully!');
      setErrors({
        firstName: '',
        lastName: '',
        university: '',
        speciality: '',
        phone: '',
        email: '',
        password: '',
        confirmPassword: '',
        general: '',
      });

      setFormData({
        firstName: '',
        lastName: '',
        university: '',
        speciality: '',
        phone: '',
        email: '',
        password: '',
        confirmPassword: '',
      });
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
          SIGN UP AS STUDENT
        </h2>

        <form onSubmit={handleSubmit}>
          {/* First name & Last name row */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <input
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First name"
                className={`block w-full rounded-lg px-3 py-3 mt-1 bg-white focus:outline-none focus:ring-2 ${
                  errors.firstName
                    ? 'focus:ring-red-500 border border-red-500'
                    : 'focus:ring-[#0073b1]'
                }`}
              />
              {errors.firstName && <p className="text-red-600 text-xs mt-1">{errors.firstName}</p>}
            </div>

            <div>
              <input
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last name"
                className={`block w-full rounded-lg px-3 py-3 mt-1 bg-white focus:outline-none focus:ring-2 ${
                  errors.lastName
                    ? 'focus:ring-red-500 border border-red-500'
                    : 'focus:ring-[#0073b1]'
                }`}
              />
              {errors.lastName && <p className="text-red-600 text-xs mt-1">{errors.lastName}</p>}
            </div>
          </div>

          {/* University/School */}
          <div className="relative w-full">
            <select
              name="university"
              value={formData.university}
              onChange={handleChange}
              className={`appearance-none block w-full rounded-lg px-3 py-3 mb-4 mt-1 bg-white focus:outline-none focus:ring-2 ${
                errors.university
                  ? 'focus:ring-red-500 border border-red-500'
                  : 'focus:ring-[#0073b1]'
              }`}
            >
              <option value="">Select your university/school</option>
              {universities.map((uni, index) => (
                <option key={index} value={uni}>
                  {uni}
                </option>
              ))}
            </select>
            <div className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-700 pointer-events-none">
              <FaChevronDown size={14} />
            </div>
          </div>
          {errors.university && (
            <p className="text-red-600 text-xs -mt-3 mb-2">{errors.university}</p>
          )}

          {/* Speciality */}
          <div className="relative w-full">
            <select
              name="speciality"
              value={formData.speciality}
              onChange={handleChange}
              className={`appearance-none block w-full rounded-lg px-3 py-3 mb-4 mt-1 bg-white focus:outline-none focus:ring-2 ${
                errors.speciality
                  ? 'focus:ring-red-500 border border-red-500'
                  : 'focus:ring-[#0073b1]'
              }`}
            >
              <option value="">Select your speciality</option>
              {specialities.map((spec, index) => (
                <option key={index} value={spec}>
                  {spec}
                </option>
              ))}
            </select>
            <div className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-700 pointer-events-none">
              <FaChevronDown size={14} />
            </div>
          </div>

          {errors.speciality && (
            <p className="text-red-600 text-xs -mt-3 mb-2">{errors.speciality}</p>
          )}

          {/* Phone number */}
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone number"
            type="tel"
            className={`block w-full rounded-lg px-3 py-3 mb-4 mt-1 bg-white focus:outline-none focus:ring-2 ${
              errors.phone ? 'focus:ring-red-500 border border-red-500' : 'focus:ring-[#0073b1]'
            }`}
          />
          {errors.phone && <p className="text-red-600 text-xs -mt-3 mb-2">{errors.phone}</p>}

          {/* Email */}
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="example@gmail.com"
            type="email"
            className={`block w-full rounded-lg px-3 py-3 mb-4 mt-1 bg-white focus:outline-none focus:ring-2 ${
              errors.email ? 'focus:ring-red-500 border border-red-500' : 'focus:ring-[#0073b1]'
            }`}
          />
          {errors.email && <p className="text-red-600 text-xs -mt-3 mb-2">{errors.email}</p>}

          {/* Password */}
          <div className="relative">
            <input
              name="password"
              type={showPwd ? 'text' : 'password'}
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className={`block w-full rounded-lg px-3 py-3 mb-2 mt-1 bg-white focus:outline-none focus:ring-2 ${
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

          {/* Confirm Password */}
          <div className="relative">
            <input
              name="confirmPassword"
              type={showConfirmPwd ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              className={`block w-full rounded-lg px-3 py-3 mb-2 mt-1 bg-white focus:outline-none focus:ring-2 ${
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

          {/* Submit button */}
          <button
            type="submit"
            className="w-full bg-[#0073b1] text-white py-3 rounded-lg mt-4 cursor-pointer hover:bg-[#005a8c] transition-colors"
          >
            Sign up
          </button>

          {/* Error and success messages */}
          {errors.general && <p className="text-red-600 text-center mt-3">{errors.general}</p>}
          {successMessage && (
            <p className="text-green-600 text-center mt-3 font-semibold">{successMessage}</p>
          )}

          {/* Login link */}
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

export default SignupStudent;
