import { useState, useEffect, useRef } from 'react';
import StudentOfferCard from '../../../components/StudentOfferCard';
import SidebarStudent from '../../../components/SidebarStudent';
import HeaderStudent from '../../../components/HeaderStudent';
// Récupère le profil étudiant depuis localStorage
const getStudentProfile = () => {
  try {
    return JSON.parse(localStorage.getItem('studentProfile') || '{}');
  } catch {
    return {};
  }
};

// Récupère l'université (institution) de l'étudiant, normalisée en minuscules sans espaces inutiles
const getStudentInstitution = () => {
  const profile = getStudentProfile();
  return (profile.university || profile.school || '').trim().toLowerCase();
};

// Filtre les offres visibles selon l'institution de l'étudiant
const getVisibleOffers = (studentInstitution = '') => {
  const allOffers = JSON.parse(localStorage.getItem('offers') || '[]');

  if (!studentInstitution) {
    // Si aucune institution connue, retourner toutes les offres publiques
    return allOffers.filter((offer) => offer.status === 'Live' && offer.visibility === 'everyone');
  }

  // Filtrer les offres visibles pour cet étudiant
  return allOffers.filter((offer) => {
    if (offer.status !== 'Live') return false;

    if (offer.visibility === 'everyone') return true;

    if (offer.visibility === 'partner') {
      // L'offre est visible si l'étudiant appartient à l'un des partenaires sélectionnés
      if (Array.isArray(offer.selectedPartners) && offer.selectedPartners.length > 0) {
        const normalizedPartners = offer.selectedPartners.map((p) => p.trim().toLowerCase());
        return normalizedPartners.includes(studentInstitution);
      }
      // Si aucun partenaire spécifié, l'offre n'est visible pour personne
      return false;
    }

    return false;
  });
};

export default function StudentHome() {
  const [studentInstitution, setStudentInstitution] = useState(() => getStudentInstitution());
  const [offers, setOffers] = useState(() => getVisibleOffers(getStudentInstitution()));
  const [isLoading, setIsLoading] = useState(false);

  const prevOffersRef = useRef(offers);
  const prevInstitutionRef = useRef(studentInstitution);

  useEffect(() => {
    const handleOffersUpdate = () => {
      const newOffers = getVisibleOffers(studentInstitution);
      if (JSON.stringify(newOffers) !== JSON.stringify(prevOffersRef.current)) {
        setOffers(newOffers);
        prevOffersRef.current = newOffers;
      }
    };

    handleOffersUpdate();
    const intervalId = setInterval(handleOffersUpdate, 3000);

    return () => clearInterval(intervalId);
  }, [studentInstitution]);

  useEffect(() => {
    const handleProfileChange = (e) => {
      if (e.key === 'studentProfile') {
        const newInstitution = getStudentInstitution();
        if (newInstitution !== prevInstitutionRef.current) {
          setStudentInstitution(newInstitution);
          prevInstitutionRef.current = newInstitution;
        }
      }
    };
    window.addEventListener('storage', handleProfileChange);
    return () => window.removeEventListener('storage', handleProfileChange);
  }, []);

  useEffect(() => {
    const handleOffersChange = (e) => {
      if (e.key === 'offers') {
        const newOffers = getVisibleOffers(studentInstitution);
        if (JSON.stringify(newOffers) !== JSON.stringify(prevOffersRef.current)) {
          setOffers(newOffers);
          prevOffersRef.current = newOffers;
        }
      }
    };
    window.addEventListener('storage', handleOffersChange);
    return () => window.removeEventListener('storage', handleOffersChange);
  }, [studentInstitution]);

  const handleRefresh = () => {
    setIsLoading(true);
    const newInstitution = getStudentInstitution();
    if (newInstitution !== prevInstitutionRef.current) {
      setStudentInstitution(newInstitution);
      prevInstitutionRef.current = newInstitution;
    }
    const newOffers = getVisibleOffers(newInstitution);
    if (JSON.stringify(newOffers) !== JSON.stringify(prevOffersRef.current)) {
      setOffers(newOffers);
      prevOffersRef.current = newOffers;
    }
    setTimeout(() => setIsLoading(false), 500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="grid grid-cols-[260px_1fr]">
        <SidebarStudent />
        <div>
          <HeaderStudent />
          <div className="p-8 bg-gray-50 min-h-screen">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold">Available Offers</h1>
              <button
                onClick={handleRefresh}
                disabled={isLoading}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Refreshing...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                      />
                    </svg>
                    Refresh Offers
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {offers.length === 0 ? (
                <div className="col-span-full text-center py-10">
                  <div className="w-20 h-20 mx-auto text-gray-300 mb-4">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1"
                        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                      />
                    </svg>
                  </div>
                  <p className="text-gray-500 text-lg mb-2">No offers available</p>
                  <p className="text-gray-400 text-sm">
                    {studentInstitution
                      ? `No offers are currently available for ${studentInstitution}`
                      : "No offers found with 'Live' status"}
                  </p>
                </div>
              ) : (
                offers.map((offer) => (
                  <StudentOfferCard
                    key={`${offer.id}-${offer.updatedAt || offer.postedAt}`}
                    offer={offer}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

//api

// import { useState, useEffect, useRef } from 'react';
// import StudentOfferCard from '../../../components/StudentOfferCard';
// import SidebarStudent from '../../../components/SidebarStudent';
// import HeaderStudent from '../../../components/HeaderStudent';

// // Récupère le profil étudiant depuis localStorage (idem)
// const getStudentProfile = () => {
//   try {
//     return JSON.parse(localStorage.getItem('studentProfile') || '{}');
//   } catch {
//     return {};
//   }
// };

// // Normalisation de l'institution (idem)
// const getStudentInstitution = () => {
//   const profile = getStudentProfile();
//   return (profile.university || profile.school || '').trim().toLowerCase();
// };

// // IMPORTANT : fonction de filtrage modifiée pour recevoir les offres depuis l’API
// const filterVisibleOffers = (offers, studentInstitution = '') => {
//   if (!studentInstitution) {
//     return offers.filter((offer) => offer.status === 'Live' && offer.visibility === 'everyone');
//   }
//   return offers.filter((offer) => {
//     if (offer.status !== 'Live') return false;
//     if (offer.visibility === 'everyone') return true;
//     if (offer.visibility === 'partner') {
//       if (Array.isArray(offer.selectedPartners) && offer.selectedPartners.length > 0) {
//         const normalizedPartners = offer.selectedPartners.map((p) => p.trim().toLowerCase());
//         return normalizedPartners.includes(studentInstitution);
//       }
//       return false;
//     }
//     return false;
//   });
// };

// export default function StudentHome() {
//   const [studentInstitution, setStudentInstitution] = useState(() => getStudentInstitution());
//   const [offers, setOffers] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);

//   const prevOffersRef = useRef([]);
//   const prevInstitutionRef = useRef(studentInstitution);

//   // Charger offres depuis l’API
//   const loadOffersFromApi = async () => {
//     setIsLoading(true);
//     try {
//       const res = await fetch('/api/offers'); // <-- change l'URL selon ton backend
//       if (!res.ok) throw new Error('Failed to fetch offers');
//       const data = await res.json();

//       const filtered = filterVisibleOffers(data, studentInstitution);
//       if (JSON.stringify(filtered) !== JSON.stringify(prevOffersRef.current)) {
//         setOffers(filtered);
//         prevOffersRef.current = filtered;
//       }
//     } catch (error) {
//       console.error(error);
//       setOffers([]);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadOffersFromApi();
//   }, [studentInstitution]);

//   // Écoute les changements du profil dans localStorage
//   useEffect(() => {
//     const handleProfileChange = (e) => {
//       if (e.key === 'studentProfile') {
//         const newInstitution = getStudentInstitution();
//         if (newInstitution !== prevInstitutionRef.current) {
//           setStudentInstitution(newInstitution);
//           prevInstitutionRef.current = newInstitution;
//         }
//       }
//     };
//     window.addEventListener('storage', handleProfileChange);
//     return () => window.removeEventListener('storage', handleProfileChange);
//   }, []);

//   // Refresh manuel
//   const handleRefresh = () => {
//     loadOffersFromApi();
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="grid grid-cols-[260px_1fr]">
//         <SidebarStudent />
//         <div>
//           <HeaderStudent />
//           <div className="p-8 bg-gray-50 min-h-screen">
//             <div className="flex justify-between items-center mb-6">
//               <h1 className="text-2xl font-bold">Available Offers</h1>
//               <button
//                 onClick={handleRefresh}
//                 disabled={isLoading}
//                 className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 {isLoading ? (
//                   <>
//                     <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
//                     Refreshing...
//                   </>
//                 ) : (
//                   <>
//                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth="2"
//                         d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
//                       />
//                     </svg>
//                     Refresh Offers
//                   </>
//                 )}
//               </button>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//               {offers.length === 0 ? (
//                 <div className="col-span-full text-center py-10">
//                   <div className="w-20 h-20 mx-auto text-gray-300 mb-4">
//                     <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth="1"
//                         d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
//                       />
//                     </svg>
//                   </div>
//                   <p className="text-gray-500 text-lg mb-2">No offers available</p>
//                   <p className="text-gray-400 text-sm">
//                     {studentInstitution
//                       ? `No offers are currently available for ${studentInstitution}`
//                       : "No offers found with 'Live' status"}
//                   </p>
//                 </div>
//               ) : (
//                 offers.map((offer) => (
//                   <StudentOfferCard
//                     key={`${offer.id}-${offer.updatedAt || offer.postedAt}`}
//                     offer={offer}
//                   />
//                 ))
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
