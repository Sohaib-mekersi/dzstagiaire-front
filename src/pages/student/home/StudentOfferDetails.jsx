import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function StudentOfferDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [now, setNow] = useState(() => Date.now());
  const [loading, setLoading] = useState(false);
  const [offer, setOffer] = useState(null);
  const [initialized, setInitialized] = useState(false);
  const [applicationStatus, setApplicationStatus] = useState(null);

  useEffect(() => {
    // Récupérer l'offre
    const savedOffers = localStorage.getItem('offers');
    if (savedOffers) {
      try {
        const offers = JSON.parse(savedOffers);
        const foundOffer = offers.find((o) => o.id === Number(id));
        setOffer(foundOffer || null);
      } catch (error) {
        console.error('Error parsing offers:', error);
      }
    }

    setInitialized(true);
  }, [id]);

  // Vérifier si l'étudiant a déjà postulé à cette offre
  useEffect(() => {
    if (!offer || !initialized) return;

    const savedApplications = localStorage.getItem('applications');
    if (!savedApplications) return;

    try {
      const savedStudent =
        localStorage.getItem('studentProfile') ||
        localStorage.getItem('user') ||
        localStorage.getItem('student');

      let studentData = {};
      if (savedStudent) {
        try {
          studentData = JSON.parse(savedStudent);
        } catch (e) {
          console.error('Error parsing student:', e);
        }
      }

      const studentId = studentData?.id || studentData?.userId || 1;
      const applications = JSON.parse(savedApplications);

      // Chercher si l'étudiant a déjà postulé à cette offre
      const existingApplication = applications.find(
        (app) => app.studentId === Number(studentId) && app.offerId === Number(offer.id)
      );

      if (existingApplication) {
        setApplicationStatus(existingApplication.status);
      } else {
        setApplicationStatus(null);
      }
    } catch (error) {
      console.error('Error checking application status:', error);
    }
  }, [offer, initialized]);

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  async function handleApply() {
    if (!offer) {
      alert('❌ Offer not found!');
      return;
    }

    // Vérifier si l'étudiant a déjà postulé
    if (applicationStatus && applicationStatus !== 'Rejected') {
      alert(`⚠️ You have already applied to this offer. Status: ${applicationStatus}`);
      return;
    }

    setLoading(true);

    try {
      // Récupérer l'étudiant actuel
      const savedStudent =
        localStorage.getItem('studentProfile') ||
        localStorage.getItem('user') ||
        localStorage.getItem('student');

      let studentData = {};
      if (savedStudent) {
        try {
          studentData = JSON.parse(savedStudent);
        } catch (e) {
          console.error('Error parsing student:', e);
        }
      }

      // Utiliser le même format d'ID que dans ApplicationStudent
      const studentId = studentData?.id || studentData?.userId || 1;
      const studentName =
        studentData?.fullName || studentData?.name || studentData?.username || 'Student Name';
      const studentEmail = studentData?.email || 'student@example.com';

      // SAUVEGARDER LES DONNÉES DE L'ÉTUDIANT DANS LA LISTE DES ÉTUDIANTS
      const savedStudents = JSON.parse(localStorage.getItem('students') || '[]');

      // Vérifier si l'étudiant existe déjà
      const existingStudentIndex = savedStudents.findIndex(
        (s) => s.id === studentId || s.userId === studentId
      );

      const studentProfileData = {
        id: studentId,
        userId: studentId,
        fullName: studentName,
        name: studentName,
        email: studentEmail,
        phone: studentData?.phone || '+213-XXX-XXX-XXX',
        location: studentData?.location || 'Algeria',
        specialty: studentData?.specialty || 'Computer Science',
        university: studentData?.university || studentData?.school || 'University',
        year: studentData?.year || 'Not specified',
        bio: studentData?.about || studentData?.bio || 'No biography available',
        skills: studentData?.skills || [],
        avatar: studentData?.avatar || studentData?.profilePicture || null,
        cvUrl: null,
        cvData: null,
      };

      if (existingStudentIndex >= 0) {
        // Mettre à jour l'étudiant existant
        savedStudents[existingStudentIndex] = {
          ...savedStudents[existingStudentIndex],
          ...studentProfileData,
        };
      } else {
        // Ajouter le nouvel étudiant
        savedStudents.push(studentProfileData);
      }

      localStorage.setItem('students', JSON.stringify(savedStudents));
      localStorage.setItem('studentProfiles', JSON.stringify(savedStudents));

      const applicationData = {
        id: Date.now(),
        studentId: Number(studentId), // Assurer que c'est un nombre
        studentName: studentName,
        studentEmail: studentEmail,
        studentPhone: studentData?.phone || '+213-XXX-XXX-XXX',
        studentLocation: studentData?.location || 'Algeria',
        studentSpecialty: studentData?.specialty || 'Computer Science',

        // Ajouter l'ID de l'étudiant pour référence
        studentProfileId: studentId,

        offerId: Number(offer.id),
        offerTitle: offer.title,
        companyId: offer.companyId || 1,
        companyName: offer.companyName || 'Tech Company',

        appliedAt: new Date().toISOString(),
        status: 'Received',
        createdAt: Date.now(),
      };

      const existingApplications = JSON.parse(localStorage.getItem('applications') || '[]');

      // Si c'est une réapplication (après un rejet), supprimer l'ancienne application
      let updatedApplications;
      if (applicationStatus === 'Rejected') {
        updatedApplications = existingApplications.filter(
          (app) => !(app.studentId === Number(studentId) && app.offerId === Number(offer.id))
        );
        updatedApplications.push(applicationData);
      } else {
        updatedApplications = [...existingApplications, applicationData];
      }

      localStorage.setItem('applications', JSON.stringify(updatedApplications));

      // Mettre à jour le statut local
      setApplicationStatus('Received');

      // Dispatch CustomEvent pour notifier dans le même onglet
      window.dispatchEvent(new CustomEvent('applicationsUpdated'));

      // Redirection après 1.5 secondes
      setTimeout(() => {
        navigate('/student/applications');
      }, 1500);
    } catch (error) {
      console.error('Error applying:', error);
      alert('❌ Error submitting application. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function formatPostedTime(postedAt) {
    if (!postedAt) return '';

    const postedTime = new Date(postedAt).getTime();
    const diffMs = now - postedTime;

    const diffMin = Math.floor(diffMs / (1000 * 60));
    const diffH = Math.floor(diffMin / 60);

    if (diffMin < 1) return 'Just now';
    if (diffMin < 60) return `${diffMin} min ago`;
    if (diffH < 24) return `${diffH} h ago`;

    return new Date(postedAt).toLocaleDateString();
  }

  // Déterminer le texte et les classes du bouton
  const getButtonConfig = () => {
    if (applicationStatus === 'Rejected') {
      return {
        text: 'Apply Offer',
        className: 'bg-blue-600 hover:bg-blue-700 text-white',
        disabled: false,
      };
    }

    if (applicationStatus && applicationStatus !== 'Rejected') {
      return {
        text: `Applied (${applicationStatus})`,
        className: 'bg-gray-400 text-white cursor-not-allowed',
        disabled: true,
      };
    }

    return {
      text: loading ? 'Applying...' : 'Apply Offer',
      className: 'bg-blue-600 hover:bg-blue-700 text-white',
      disabled: loading,
    };
  };

  const buttonConfig = getButtonConfig();

  if (!initialized) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!offer) {
    return <div className="min-h-screen flex items-center justify-center">Offer not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 -mt-18">
      <div className="max-w-5xl mx-auto mt-10">
        <button onClick={() => navigate(-1)} className="mb-6 text-gray-600 hover:text-gray-900">
          ← Back to offers
        </button>

        <div className="bg-white rounded-lg shadow p-8 mt-10">
          <h1 className="text-2xl font-bold mb-4">{offer.title}</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="md:col-span-2">
              <h2 className="text-sm font-semibold mb-2">Description</h2>
              <p className="text-sm text-gray-600">{offer.description}</p>

              <div className="mt-6">
                <h3 className="text-sm font-semibold mb-1">Topic</h3>
                <p className="text-sm text-gray-600">{offer.topic}</p>
              </div>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span>Duration</span>
                <span className="font-medium">{offer.duration}</span>
              </div>

              <div className="flex justify-between">
                <span>Salary</span>
                <span className="font-medium">{offer.salary} DA</span>
              </div>
            </div>
          </div>

          <div className="mt-10 flex justify-between items-center">
            <div className="flex items-center gap-6">
              <span className="font-medium px-3 py-1 border rounded-full text-gray-700">
                {offer.type}
              </span>

              <p className="text-sm text-gray-500">posted {formatPostedTime(offer.postedAt)}</p>
            </div>

            {/* Afficher le statut de l'application */}
            {applicationStatus && applicationStatus !== 'Rejected' && (
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">
                  Your application status: <span className="font-medium">{applicationStatus}</span>
                </span>
              </div>
            )}

            <button
              onClick={handleApply}
              disabled={buttonConfig.disabled || loading}
              className={`rounded-lg text-[14px] text-center px-4 py-2 cursor-pointer transition-colors ${
                buttonConfig.className
              } ${buttonConfig.disabled ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {buttonConfig.text}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

//api 

// import { useState, useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';

// export default function StudentOfferDetails() {
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const [now, setNow] = useState(() => Date.now());
//   const [loading, setLoading] = useState(false);
//   const [offer, setOffer] = useState(null);
//   const [initialized, setInitialized] = useState(false);
//   const [applicationStatus, setApplicationStatus] = useState(null);
//   const [studentData, setStudentData] = useState(null);

//   // Récupérer l'offre depuis backend
//   useEffect(() => {
//     setLoading(true);
//     fetch(`/api/offers/${id}`)
//       .then(res => {
//         if (!res.ok) throw new Error('Offer not found');
//         return res.json();
//       })
//       .then(data => setOffer(data))
//       .catch(error => {
//         console.error('Error fetching offer:', error);
//         setOffer(null);
//       })
//       .finally(() => {
//         setLoading(false);
//         setInitialized(true);
//       });
//   }, [id]);

//   // Récupérer le profil étudiant depuis backend
//   useEffect(() => {
//     fetch('/api/student/profile')
//       .then(res => {
//         if (!res.ok) throw new Error('Failed to fetch profile');
//         return res.json();
//       })
//       .then(data => setStudentData(data))
//       .catch(err => {
//         console.error('Error fetching student profile:', err);
//         setStudentData(null);
//       });
//   }, []);

//   // Vérifier le statut de la candidature via backend
//   useEffect(() => {
//     if (!offer || !studentData) return;

//     fetch(`/api/applications?studentId=${studentData.id}&offerId=${offer.id}`)
//       .then(res => {
//         if (!res.ok) throw new Error('Failed to fetch applications');
//         return res.json();
//       })
//       .then(applications => {
//         if (applications.length > 0) {
//           setApplicationStatus(applications[0].status);
//         } else {
//           setApplicationStatus(null);
//         }
//       })
//       .catch(err => {
//         console.error('Error fetching applications:', err);
//       });
//   }, [offer, studentData]);

//   // Mise à jour du timer
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setNow(Date.now());
//     }, 60000);
//     return () => clearInterval(interval);
//   }, []);

//   // Fonction pour postuler via backend
//   async function handleApply() {
//     if (!offer || !studentData) {
//       alert('❌ Offer or student data not loaded!');
//       return;
//     }

//     if (applicationStatus && applicationStatus !== 'Rejected') {
//       alert(`⚠️ You have already applied. Status: ${applicationStatus}`);
//       return;
//     }

//     setLoading(true);

//     const applicationData = {
//       studentId: studentData.id,
//       offerId: offer.id,
//       appliedAt: new Date().toISOString(),
//       status: 'Received',
//     };

//     try {
//       const res = await fetch('/api/applications', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(applicationData),
//       });

//       if (!res.ok) throw new Error('Failed to submit application');

//       setApplicationStatus('Received');

//       // Redirection après 1.5 secondes
//       setTimeout(() => navigate('/student/applications'), 1500);
//     } catch (error) {
//       console.error('Error applying:', error);
//       alert('❌ Error submitting application. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   }

//   // Formatage du temps depuis la publication
//   function formatPostedTime(postedAt) {
//     if (!postedAt) return '';

//     const postedTime = new Date(postedAt).getTime();
//     const diffMs = now - postedTime;

//     const diffMin = Math.floor(diffMs / (1000 * 60));
//     const diffH = Math.floor(diffMin / 60);

//     if (diffMin < 1) return 'Just now';
//     if (diffMin < 60) return `${diffMin} min ago`;
//     if (diffH < 24) return `${diffH} h ago`;

//     return new Date(postedAt).toLocaleDateString();
//   }

//   // Config du bouton selon le statut
//   const getButtonConfig = () => {
//     if (applicationStatus === 'Rejected') {
//       return {
//         text: 'Apply Offer',
//         className: 'bg-blue-600 hover:bg-blue-700 text-white',
//         disabled: false,
//       };
//     }

//     if (applicationStatus && applicationStatus !== 'Rejected') {
//       return {
//         text: `Applied (${applicationStatus})`,
//         className: 'bg-gray-400 text-white cursor-not-allowed',
//         disabled: true,
//       };
//     }

//     return {
//       text: loading ? 'Applying...' : 'Apply Offer',
//       className: 'bg-blue-600 hover:bg-blue-700 text-white',
//       disabled: loading,
//     };
//   };

//   const buttonConfig = getButtonConfig();

//   if (loading && !initialized) {
//     return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
//   }

//   if (!offer && initialized) {
//     return <div className="min-h-screen flex items-center justify-center">Offer not found</div>;
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-6 -mt-18">
//       <div className="max-w-5xl mx-auto mt-10">
//         <button onClick={() => navigate(-1)} className="mb-6 text-gray-600 hover:text-gray-900">
//           ← Back to offers
//         </button>

//         <div className="bg-white rounded-lg shadow p-8 mt-10">
//           <h1 className="text-2xl font-bold mb-4">{offer?.title}</h1>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
//             <div className="md:col-span-2">
//               <h2 className="text-sm font-semibold mb-2">Description</h2>
//               <p className="text-sm text-gray-600">{offer?.description}</p>

//               <div className="mt-6">
//                 <h3 className="text-sm font-semibold mb-1">Topic</h3>
//                 <p className="text-sm text-gray-600">{offer?.topic}</p>
//               </div>
//             </div>

//             <div className="space-y-4 text-sm">
//               <div className="flex justify-between">
//                 <span>Duration</span>
//                 <span className="font-medium">{offer?.duration}</span>
//               </div>

//               <div className="flex justify-between">
//                 <span>Salary</span>
//                 <span className="font-medium">{offer?.salary} DA</span>
//               </div>
//             </div>
//           </div>

//           <div className="mt-10 flex justify-between items-center">
//             <div className="flex items-center gap-6">
//               <span className="font-medium px-3 py-1 border rounded-full text-gray-700">{offer?.type}</span>

//               <p className="text-sm text-gray-500">posted {formatPostedTime(offer?.postedAt)}</p>
//             </div>

//             {applicationStatus && applicationStatus !== 'Rejected' && (
//               <div className="flex items-center gap-4">
//                 <span className="text-sm text-gray-600">
//                   Your application status: <span className="font-medium">{applicationStatus}</span>
//                 </span>
//               </div>
//             )}

//             <button
//               onClick={handleApply}
//               disabled={buttonConfig.disabled}
//               className={`rounded-lg text-[14px] text-center px-4 py-2 cursor-pointer transition-colors ${
//                 buttonConfig.className
//               } ${buttonConfig.disabled ? 'opacity-70 cursor-not-allowed' : ''}`}
//             >
//               {buttonConfig.text}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
