import { useState, useEffect } from 'react';
import SidebarCompany from '../../../components/SidebarCompany';
import HeaderAfterSign from '../../../components/HeaderAfterSign';
import {
  FiUsers,
  FiBriefcase,
  FiClock,
  FiTrendingUp,
  FiActivity,
  FiTarget,
  FiCheckCircle,
  FiArchive,
} from 'react-icons/fi';
import { Link } from 'react-router-dom';

// Fonction pour récupérer les offres depuis localStorage
const getOffersFromStorage = () => {
  const savedOffers = localStorage.getItem('offers');
  if (savedOffers) {
    return JSON.parse(savedOffers);
  }
  return [];
};

// Fonction pour récupérer les données de profil depuis localStorage
const getProfileFromStorage = () => {
  const savedProfile = localStorage.getItem('companyProfile');
  if (savedProfile) {
    return JSON.parse(savedProfile);
  }
  return {
    name: 'Company Name',
    specialties: [],
    partners: [],
  };
};

export default function DashboardCompany() {
  const [profile, setProfile] = useState({});
  const [stats, setStats] = useState({
    totalApplicants: 0,
    totalOffers: 0,
    closedOffers: 0,
    liveOffers: 0,
    archivedOffers: 0,
    averageApplicantsPerOffer: 0,
    completionRate: 0,
  });
  const [loading, setLoading] = useState(true);

  // Fonction pour calculer les statistiques
  const calculateStats = (offersList) => {
    let totalApplicants = 0;
    let totalOffers = offersList.length;
    let closedOffers = 0;
    let liveOffers = 0;
    let archivedOffers = 0;

    offersList.forEach((offer) => {
      totalApplicants += offer.applicants || 0;

      if (offer.status === 'Closed') closedOffers++;
      else if (offer.status === 'Live') liveOffers++;
      else if (offer.status === 'Archived') archivedOffers++;
    });

    const averageApplicantsPerOffer =
      totalOffers > 0 ? (totalApplicants / totalOffers).toFixed(1) : 0;
    const completionRate = totalOffers > 0 ? Math.round((closedOffers / totalOffers) * 100) : 0;

    setStats({
      totalApplicants,
      totalOffers,
      closedOffers,
      liveOffers,
      archivedOffers,
      averageApplicantsPerOffer,
      completionRate,
    });
  };

  // Charger les données
  useEffect(() => {
    const loadData = () => {
      const offersData = getOffersFromStorage();
      const profileData = getProfileFromStorage();

      setProfile(profileData);
      calculateStats(offersData);
      setLoading(false);
    };

    loadData();

    // Écouter les changements de localStorage
    const handleStorageChange = () => {
      loadData();
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="grid grid-cols-[260px_1fr]">
          <SidebarCompany stats={stats} />
          <div className="p-8 flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading dashboard...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="grid grid-cols-[260px_1fr]">
        <SidebarCompany stats={stats} />
        <div>
          <HeaderAfterSign />

          <div className="p-8">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-gray-900">Welcome back, {profile.name}!</h1>
              <p className="text-gray-600 mt-2">
                Here's what's happening with your offers and applicants today.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {/* Total Offers Card */}
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Total Offers</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalOffers}</p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <FiBriefcase className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center text-sm text-green-600">
                    <FiTrendingUp className="mr-1" />
                    <Link
                      to="/company/offers"
                      className="text-sm text-green-600 hover:text-green-800 font-medium"
                    >
                      All offers overview →
                    </Link>
                  </div>
                </div>
              </div>
              {/* Total Applicants Card */}
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Total Applicants</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalApplicants}</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <FiUsers className="h-6 w-6 text-green-600" />
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center text-sm text-blue-600">
                    <FiActivity className="mr-1" />
                    <span>Applicant activity</span>
                  </div>
                </div>
              </div>

              {/* Live Offers Card */}
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Live Offers</p>
                    <p className="text-3xl font-bold text-green-600 mt-2">{stats.liveOffers}</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <FiClock className="h-6 w-6 text-green-600" />
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center text-sm text-green-600">
                    <FiTarget className="mr-1" />
                    <Link
                      to="/company/offers?status=Live"
                      className="text-sm text-green-600 hover:text-green-800 font-medium"
                    >
                      View Live offers →
                    </Link>
                  </div>
                </div>
              </div>
              {/* Closed Offers Card */}
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Closed Offers</p>
                    <p className="text-3xl font-bold text-red-600 mt-2">{stats.closedOffers}</p>
                  </div>
                  <div className="p-3 bg-red-50 rounded-lg">
                    <FiCheckCircle className="h-6 w-6 text-red-600" />
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center text-sm text-red-600">
                    <FiCheckCircle className="mr-1" />
                    <Link
                      to="/company/offers?status=Closed"
                      className="text-sm text-red-600 hover:text-red-800 font-medium"
                    >
                      View Closed offers →
                    </Link>
                  </div>
                </div>
              </div>
              {/* Archived Offers Card */}
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Archived Offers</p>
                    <p className="text-3xl font-bold text-purple-600 mt-2">
                      {stats.archivedOffers}
                    </p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <FiArchive className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center text-sm text-purple-600">
                    <FiArchive className="mr-1" />
                    <Link
                      to="/company/offers?status=Archived"
                      className="text-sm text-purple-600 hover:text-purple-800 font-medium"
                    >
                      View Archived offers →
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions Section */}
            <div className="bg-white rounded-xl shadow-sm border p-6 mb-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link
                  to="/add-offer"
                  className="flex items-center justify-between p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded">
                      <span className="text-blue-600 font-bold text-lg">+</span>
                    </div>
                    <div>
                      <span className="font-medium text-blue-700">Create New Offer</span>
                      <p className="text-xs text-blue-600 mt-1">Post a new job or internship</p>
                    </div>
                  </div>
                  <FiBriefcase className="h-5 w-5 text-blue-600" />
                </Link>

                <Link
                  to="/company/profile"
                  className="flex items-center justify-between p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded">
                      <FiUsers className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <span className="font-medium text-green-700">Edit Company Profile</span>
                      <p className="text-xs text-green-600 mt-1">Update company information</p>
                    </div>
                  </div>
                  <FiActivity className="h-5 w-5 text-green-600" />
                </Link>

                <Link
                  to="/company/offers"
                  className="flex items-center justify-between p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-100 rounded">
                      <FiBriefcase className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <span className="font-medium text-purple-700">Manage Offers</span>
                      <p className="text-xs text-purple-600 mt-1">View and edit all offers</p>
                    </div>
                  </div>
                  <FiTrendingUp className="h-5 w-5 text-purple-600" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

//avec api

// import { useState, useEffect } from 'react';
// import SidebarCompany from '../../../components/SidebarCompany';
// import HeaderAfterSign from '../../../components/HeaderAfterSign';
// import {
//   FiUsers,
//   FiBriefcase,
//   FiClock,
//   FiTrendingUp,
//   FiActivity,
//   FiTarget,
//   FiCheckCircle,
//   FiArchive,
// } from 'react-icons/fi';
// import { Link } from 'react-router-dom';

// export default function DashboardCompany() {
//   const [profile, setProfile] = useState({});
//   const [stats, setStats] = useState({
//     totalApplicants: 0,
//     totalOffers: 0,
//     closedOffers: 0,
//     liveOffers: 0,
//     archivedOffers: 0,
//     averageApplicantsPerOffer: 0,
//     completionRate: 0,
//   });
//   const [loading, setLoading] = useState(true);

//   // Calcule les statistiques à partir des offres
//   const calculateStats = (offersList) => {
//     let totalApplicants = 0;
//     let totalOffers = offersList.length;
//     let closedOffers = 0;
//     let liveOffers = 0;
//     let archivedOffers = 0;

//     offersList.forEach((offer) => {
//       totalApplicants += offer.applicants || 0;

//       if (offer.status === 'Closed') closedOffers++;
//       else if (offer.status === 'Live') liveOffers++;
//       else if (offer.status === 'Archived') archivedOffers++;
//     });

//     const averageApplicantsPerOffer =
//       totalOffers > 0 ? (totalApplicants / totalOffers).toFixed(1) : 0;
//     const completionRate = totalOffers > 0 ? Math.round((closedOffers / totalOffers) * 100) : 0;

//     setStats({
//       totalApplicants,
//       totalOffers,
//       closedOffers,
//       liveOffers,
//       archivedOffers,
//       averageApplicantsPerOffer,
//       completionRate,
//     });
//   };

//   useEffect(() => {
//     async function loadData() {
//       try {
//         // Récupérer profil
//         const profileResponse = await fetch('/api/company/profile');
//         const profileData = await profileResponse.json();

//         // Récupérer offres
//         const offersResponse = await fetch('/api/company/offers');
//         const offersData = await offersResponse.json();

//         setProfile(profileData);
//         calculateStats(offersData);
//       } catch (error) {
//         console.error('Erreur lors du chargement des données:', error);
//         // Tu peux ici gérer un état d'erreur ou un fallback
//       } finally {
//         setLoading(false);
//       }
//     }

//     loadData();
//   }, []);

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50">
//         <div className="grid grid-cols-[260px_1fr]">
//           <SidebarCompany stats={stats} />
//           <div className="p-8 flex items-center justify-center">
//             <div className="text-center">
//               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//               <p className="mt-4 text-gray-600">Loading dashboard...</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Ton JSX d'affichage reste inchangé (je ne le copie pas ici pour éviter la répétition)
//   // Juste penser à utiliser `profile.name` et `stats` comme dans ton code d'origine.

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="grid grid-cols-[260px_1fr]">
//         <SidebarCompany stats={stats} />
//         <div>
//           <HeaderAfterSign />
//           <div className="p-8">
//             <div className="mb-8">
//               <h1 className="text-2xl font-bold text-gray-900">Welcome back, {profile.name}!</h1>
//               <p className="text-gray-600 mt-2">
//                 Here's what's happening with your offers and applicants today.
//               </p>
//             </div>
//             {/* ... tout le reste de ton JSX ici sans modification ... */}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
