import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaPhone, FaLocationDot } from 'react-icons/fa6';

import SidebarStudent from '../../../components/SidebarStudent';
import HeaderStudent from '../../../components/HeaderStudent';
import coverImage from '../../../assets/profile1.png';

const defaultStudent = {
  fullName: 'FULL NAME',
  specialty: 'SPECIALITY',
  email: 'example@gmail.com',
  phone: '+213-XXX-XXX-XXX',
  location: 'Algeria',
  about: 'Write something about yourself...',
  university: 'Enter your university',
  school: 'Enter your university',
  socials: {
    facebook: '',
    instagram: '',
    twitter: '',
    linkedin: '',
    website: '',
  },
  avatar: null,
  profilePicture: null,
};

export default function ProfileStudent() {
  const navigate = useNavigate();
  const [student, setStudent] = useState(defaultStudent);
  const [loading, setLoading] = useState(true);
  const [avatarPreview, setAvatarPreview] = useState(null);

  useEffect(() => {
    loadProfile();
  }, []);

  // Écouter les changements de localStorage
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'studentProfile') {
        console.log('Profile changed in localStorage, updating...');
        loadProfile(); // Recharger le profil
      }
    };

    window.addEventListener('storage', handleStorageChange);

    // Vérifier périodiquement les changements (pour le même onglet)
    const interval = setInterval(() => {
      loadProfile();
    }, 2000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const loadProfile = () => {
    try {
      setLoading(true);
      const saved = localStorage.getItem('studentProfile');

      if (saved) {
        const parsed = JSON.parse(saved);
        console.log('Loaded profile:', parsed);
        setStudent(parsed);

        // Chercher l'avatar dans plusieurs champs possibles
        const avatar = parsed.avatar || parsed.profilePicture || parsed.avatarUrl;
        console.log('Avatar found:', avatar);
        setAvatarPreview(avatar);
      } else {
        setStudent(defaultStudent);
        setAvatarPreview(null);
      }
    } catch (err) {
      console.error('Error loading profile:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditPhoto = () => {
    navigate('/student/cv');
  };

  const handleRefresh = () => {
    loadProfile();
    alert('Profile refreshed!');
  };

  // Si tu as un mode édition dans ProfileStudent, ajoute ceci:
  const saveStudentToGlobalList = () => {
    try {
      const savedStudents = JSON.parse(localStorage.getItem('students') || '[]');
      const studentId = student.id || student.userId || 1;

      const studentData = {
        id: studentId,
        userId: studentId,
        fullName: student.fullName,
        name: student.fullName,
        email: student.email,
        phone: student.phone,
        location: student.location,
        specialty: student.specialty,
        university: student.university,
        bio: student.about,
        skills: student.skills || [],
        avatar: student.avatar || student.profilePicture,
        cvUrl: null,
        cvData: null,
      };

      const existingStudentIndex = savedStudents.findIndex(
        (s) => s.id === studentId || s.userId === studentId
      );

      if (existingStudentIndex >= 0) {
        savedStudents[existingStudentIndex] = studentData;
      } else {
        savedStudents.push(studentData);
      }

      localStorage.setItem('students', JSON.stringify(savedStudents));
      localStorage.setItem('studentProfiles', JSON.stringify(savedStudents));

      console.log('Student saved to global list:', studentData);
    } catch (error) {
      console.error('Error saving student to global list:', error);
    }
  };

  // Appelle cette fonction quand le profil est chargé
  useEffect(() => {
    loadProfile();

    // Sauvegarder l'étudiant dans la liste globale
    if (!loading && student && student.fullName !== defaultStudent.fullName) {
      saveStudentToGlobalList();
    }
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 grid grid-cols-[224px_1fr]">
        <SidebarStudent />
        <div className="flex items-center justify-center">
          <div className="animate-spin h-10 w-10 border-b-2 border-blue-600 rounded-full" />
        </div>
      </div>
    );
  }

  const displayOrPlaceholder = (value, placeholder) =>
    value && value.trim() !== '' && value !== placeholder ? value : placeholder;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="grid grid-cols-[224px_1fr]">
        <SidebarStudent />
        <div>
          <HeaderStudent />

          <div
            className="h-48 bg-cover bg-center relative"
            style={{ backgroundImage: `url(${coverImage})` }}
          >
            {/* Bouton refresh en haut à droite */}
            <button
              onClick={handleRefresh}
              className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 flex items-center gap-2"
              title="Refresh profile"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              Refresh
            </button>

            {/* Avatar */}
            <div
              className="absolute -bottom-14 left-10 w-28 h-28 bg-white rounded-full shadow flex items-center justify-center overflow-hidden group cursor-pointer border-2 border-white"
              onClick={handleEditPhoto}
              title="Click to edit photo"
            >
              {avatarPreview ? (
                <>
                  <img
                    src={avatarPreview}
                    alt="Profile"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      console.error('Failed to load avatar:', avatarPreview);
                      e.target.style.display = 'none';
                    }}
                  />
                </>
              ) : (
                <>
                  <div className="flex items-center justify-center w-full h-full bg-blue-100">
                    <span className="text-blue-600 font-bold text-2xl">
                      {student.fullName?.charAt(0) || '?'}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="px-10 pt-20 pb-10 space-y-10">
            <div>
              <h1 className="text-2xl font-semibold">
                {displayOrPlaceholder(student.fullName, 'Full Name')}
              </h1>
              <p className="text-blue-600">
                {displayOrPlaceholder(student.specialty, 'Specialty')}
              </p>
              <p className="text-gray-500 text-sm mt-1">
                {student.email && student.email !== 'example@gmail.com' ? student.email : ''}
              </p>
            </div>

            <div className="flex justify-between gap-10">
              <div className="w-[60%] space-y-6">
                <div>
                  <h3 className="font-semibold mb-2">ABOUT ME</h3>
                  <p className="text-gray-700 text-sm whitespace-pre-line">
                    {displayOrPlaceholder(student.about, 'Write something about yourself...')}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">University / School</h3>
                  <p className="text-gray-700 text-sm">
                    {displayOrPlaceholder(student.university, 'Enter your university')}
                  </p>
                </div>

                {/* Affichage de l'éducation complète */}
                {student.education && student.education.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2">EDUCATION</h3>
                    {student.education.map((edu, index) => (
                      <div key={index} className="mb-3">
                        <p className="text-gray-800 font-medium">{edu.degree}</p>
                        <p className="text-gray-600 text-sm">{edu.school}</p>
                        <p className="text-gray-500 text-xs">{edu.year}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="w-[35%] space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">Contact me</h3>
                  {[
                    { icon: FaEnvelope, key: 'email', label: 'Email' },
                    { icon: FaPhone, key: 'phone', label: 'Phone' },
                    { icon: FaLocationDot, key: 'location', label: 'Location' },
                  ].map(({ icon, key, label }) => {
                    const IconComponent = icon;
                    const value = student[key];
                    const displayValue =
                      value &&
                      value.trim() !== '' &&
                      !value.includes('XXX') &&
                      value !== 'example@gmail.com' &&
                      value !== 'Algeria'
                        ? value
                        : '—';

                    return (
                      <div key={key} className="flex items-center gap-3 mb-3 text-sm text-gray-700">
                        <IconComponent className="text-blue-600 flex-shrink-0" size={16} />
                        <div className="min-w-0">
                          <div className="font-medium text-gray-500 text-xs">{label}</div>
                          <div className="truncate">{displayValue}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-8 p-3 bg-blue-600 rounded text-xs text-white cursor-pointer hover:bg-blue-800 w-fit flex justify-end mx-auto mr-0">
              <Link to={'/student/cv'}>See CV</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// avec api 

// import { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { FaEnvelope, FaPhone, FaLocationDot } from 'react-icons/fa6';

// import SidebarStudent from '../../../components/SidebarStudent';
// import HeaderStudent from '../../../components/HeaderStudent';
// import coverImage from '../../../assets/profile1.png';

// const defaultStudent = {
//   fullName: 'FULL NAME',
//   specialty: 'SPECIALITY',
//   email: 'example@gmail.com',
//   phone: '+213-XXX-XXX-XXX',
//   location: 'Algeria',
//   about: 'Write something about yourself...',
//   university: 'Enter your university',
//   school: 'Enter your university',
//   socials: {
//     facebook: '',
//     instagram: '',
//     twitter: '',
//     linkedin: '',
//     website: '',
//   },
//   avatar: null,
//   profilePicture: null,
// };

// export default function ProfileStudent() {
//   const navigate = useNavigate();
//   const [student, setStudent] = useState(defaultStudent);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [avatarPreview, setAvatarPreview] = useState(null);

//   // Charger profil backend
//   const loadProfile = async () => {
//     setLoading(true);
//     try {
//       const res = await fetch('/api/student/profile');
//       if (!res.ok) throw new Error('Failed to fetch profile');
//       const data = await res.json();
//       setStudent(data);

//       const avatar = data.avatar || data.profilePicture || data.avatarUrl;
//       setAvatarPreview(avatar);
//     } catch (e) {
//       console.error(e);
//       setStudent(defaultStudent);
//       setAvatarPreview(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadProfile();
//   }, []);

//   // Sauvegarder profil backend
//   const saveProfile = async () => {
//     setSaving(true);
//     try {
//       const res = await fetch('/api/student/profile', {
//         method: 'POST', // ou PUT selon API
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(student),
//       });
//       if (!res.ok) throw new Error('Failed to save profile');
//       const saved = await res.json();
//       setStudent(saved);
//       alert('Profile saved!');
//     } catch (e) {
//       console.error(e);
//       alert('Error saving profile');
//     } finally {
//       setSaving(false);
//     }
//   };

//   // Modifier un champ
//   const handleChange = (field, value) => {
//     setStudent((prev) => ({ ...prev, [field]: value }));
//   };

//   if (loading)
//     return (
//       <div className="min-h-screen bg-gray-50 grid grid-cols-[224px_1fr]">
//         <SidebarStudent />
//         <div className="flex items-center justify-center">
//           <div className="animate-spin h-10 w-10 border-b-2 border-blue-600 rounded-full" />
//         </div>
//       </div>
//     );

//   const displayOrPlaceholder = (value, placeholder) =>
//     value && value.trim() !== '' && value !== placeholder ? value : placeholder;

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="grid grid-cols-[224px_1fr]">
//         <SidebarStudent />
//         <div>
//           <HeaderStudent />

//           <div
//             className="h-48 bg-cover bg-center relative"
//             style={{ backgroundImage: `url(${coverImage})` }}
//           >
//             <div
//               className="absolute -bottom-14 left-10 w-28 h-28 bg-white rounded-full shadow flex items-center justify-center overflow-hidden group cursor-pointer border-2 border-white"
//               title="Profile picture"
//             >
//               {avatarPreview ? (
//                 <img
//                   src={avatarPreview}
//                   alt="Profile"
//                   className="w-full h-full object-cover"
//                   onError={(e) => {
//                     e.target.style.display = 'none';
//                   }}
//                 />
//               ) : (
//                 <div className="flex items-center justify-center w-full h-full bg-blue-100">
//                   <span className="text-blue-600 font-bold text-2xl">
//                     {student.fullName?.charAt(0) || '?'}
//                   </span>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="px-10 pt-20 pb-10 space-y-10 max-w-4xl mx-auto">
//             <div>
//               <h1 className="text-2xl font-semibold mb-4">Edit Profile</h1>

//               <label className="block mb-4">
//                 <span className="text-gray-700 font-medium">Full Name</span>
//                 <input
//                   type="text"
//                   value={student.fullName}
//                   onChange={(e) => handleChange('fullName', e.target.value)}
//                   className="mt-1 block w-full border rounded p-2"
//                 />
//               </label>

//               <label className="block mb-4">
//                 <span className="text-gray-700 font-medium">Specialty</span>
//                 <input
//                   type="text"
//                   value={student.specialty}
//                   onChange={(e) => handleChange('specialty', e.target.value)}
//                   className="mt-1 block w-full border rounded p-2"
//                 />
//               </label>

//               <label className="block mb-4">
//                 <span className="text-gray-700 font-medium">Email</span>
//                 <input
//                   type="email"
//                   value={student.email}
//                   onChange={(e) => handleChange('email', e.target.value)}
//                   className="mt-1 block w-full border rounded p-2"
//                 />
//               </label>

//               <label className="block mb-4">
//                 <span className="text-gray-700 font-medium">Phone</span>
//                 <input
//                   type="tel"
//                   value={student.phone}
//                   onChange={(e) => handleChange('phone', e.target.value)}
//                   className="mt-1 block w-full border rounded p-2"
//                 />
//               </label>

//               <label className="block mb-4">
//                 <span className="text-gray-700 font-medium">Location</span>
//                 <input
//                   type="text"
//                   value={student.location}
//                   onChange={(e) => handleChange('location', e.target.value)}
//                   className="mt-1 block w-full border rounded p-2"
//                 />
//               </label>

//               <label className="block mb-4">
//                 <span className="text-gray-700 font-medium">University</span>
//                 <input
//                   type="text"
//                   value={student.university}
//                   onChange={(e) => handleChange('university', e.target.value)}
//                   className="mt-1 block w-full border rounded p-2"
//                 />
//               </label>

//               <label className="block mb-4">
//                 <span className="text-gray-700 font-medium">About Me</span>
//                 <textarea
//                   rows="4"
//                   value={student.about}
//                   onChange={(e) => handleChange('about', e.target.value)}
//                   className="mt-1 block w-full border rounded p-2"
//                 />
//               </label>

//               <button
//                 onClick={saveProfile}
//                 disabled={saving}
//                 className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
//               >
//                 {saving ? 'Saving...' : 'Save Profile'}
//               </button>
//             </div>

//             <div className="mt-8 p-3 bg-blue-600 rounded text-xs text-white cursor-pointer hover:bg-blue-800 w-fit flex justify-end mx-auto mr-0">
//               <Link to={'/student/cv'}>See CV</Link>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

