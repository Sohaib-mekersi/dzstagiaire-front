import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Building, Mail, Phone, MapPin, Target, Users } from 'lucide-react';
import SidebarStudent from '../../../components/SidebarStudent';
import HeaderStudent from '../../../components/HeaderStudent';
// import {
//   getStudentProfile,
//   getApplications,
//   getOffers,
//   getCompanies,
// } from '../../../api/localStorageAPI';

export default function ApplicationStudent() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [student, setStudent] = useState(null);
  const [currentTime, setCurrentTime] = useState(() => Date.now());
  const prevApplicationsRef = useRef([]);

  // États pour la modal du profil entreprise
  const [showCompanyModal, setShowCompanyModal] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  // Notification toast simple
  const showNotification = useCallback((message) => {
    const toast = document.createElement('div');
    toast.className =
      'fixed top-4 right-4 bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg z-50 animate-fade-in-down';
    toast.innerHTML = `
      <div class="flex items-center gap-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span class="font-medium">${message}</span>
      </div>
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('animate-fade-out-up');
      setTimeout(() => {
        if (toast.parentNode) {
          document.body.removeChild(toast);
        }
      }, 300);
    }, 3000);
  }, []);

  //api
//   useEffect(() => {
//     async function loadData() {
//       setLoading(true);
//       const studentData = await getStudentProfile();
//       setStudent(studentData);

//       if (!studentData) {
//         setApplications([]);
//         setLoading(false);
//         return;
//       }

//       const apps = await getApplications(studentData.id);
//       const offers = await getOffers();
//       const companies = await getCompanies();

//       // Enrichir les applications avec infos des offres et entreprises (comme tu fais)
//       const enrichedApps = apps.map((app) => {
//         const offer = offers.find((o) => o.id === app.offerId);
//         const company = companies.find((c) => c.id === (offer?.companyId || app.companyId));
//         return {
//           ...app,
//           offerTitle: offer?.title || app.offerTitle || 'Unknown Offer',
//           companyName: company?.name || app.companyName || 'Unknown Company',
//           companyData: company || {
//             name: app.companyName || 'Unknown Company',
//             email: 'contact@company.com',
//             phone: '+213-XXX-XXX-XXX',
//             address: 'Address not specified',
//             about: 'Company info not available',
//             specialties: [],
//             partners: [],
//             logo: null,
//           },
//         };
//       });

//       setApplications(enrichedApps);
//       setLoading(false);
//     }

//     loadData();
//   }, []);
  // Charger le profil étudiant au démarrage
  
  useEffect(() => {
    try {
      const savedStudent = localStorage.getItem('studentProfile') || localStorage.getItem('user');
      if (savedStudent) {
        const studentData = JSON.parse(savedStudent);
        setStudent(studentData);
      }
    } catch (error) {
      console.error('Error loading student:', error);
    }
  }, []);

  // Charger les candidatures du student et enrichir avec les données de l'entreprise
  const loadApplications = useCallback(async () => {
    setLoading(true);
    try {
      const savedApplications = localStorage.getItem('applications');
      const savedOffers = localStorage.getItem('offers') || '[]';
      const savedCompanies =
        localStorage.getItem('companies') || localStorage.getItem('companyProfile') || '[]';

      if (!savedApplications) {
        setApplications([]);
        prevApplicationsRef.current = [];
        return;
      }

      const allApps = JSON.parse(savedApplications);
      const offers = JSON.parse(savedOffers);
      const companiesData =
        typeof savedCompanies === 'string' ? JSON.parse(savedCompanies) : savedCompanies;

      const studentData =
        student ||
        JSON.parse(localStorage.getItem('studentProfile') || localStorage.getItem('user') || '{}');

      const studentId = studentData?.id || studentData?.userId || 1;

      // Filtrer les candidatures du student
      const studentApps = allApps.filter((app) => Number(app.studentId) === Number(studentId));

      // Enrichir chaque candidature avec les infos de l'offre correspondante
      const enrichedApps = studentApps.map((app) => {
        const offer = offers.find((o) => o.id === app.offerId);

        // Trouver les données de l'entreprise
        let companyData = null;
        if (Array.isArray(companiesData)) {
          companyData = companiesData.find((c) => c.id === (offer?.companyId || app.companyId));
        } else if (companiesData && companiesData.id === (offer?.companyId || app.companyId)) {
          companyData = companiesData;
        }

        return {
          ...app,
          offerTitle: offer?.title || app.offerTitle || 'Unknown Offer',
          offerDescription: offer?.description || '',
          companyName: offer?.companyName || app.companyName || 'Unknown Company',
          companyId: offer?.companyId || app.companyId,
          offerLocation: offer?.location || '',
          offerSalary: offer?.salary || '',
          appliedDate: app.appliedAt || app.createdAt || Date.now(),
          companyData: companyData || {
            name: offer?.companyName || app.companyName || 'Unknown Company',
            email: 'contact@company.com',
            phone: '+213-XXX-XXX-XXX',
            address: 'Address not specified',
            about: 'Company information not available.',
            specialties: [],
            partners: [],
            logo: null,
          },
        };
      });

      // Mettre à jour uniquement si changement
      if (JSON.stringify(enrichedApps) !== JSON.stringify(prevApplicationsRef.current)) {
        setApplications(enrichedApps);
        prevApplicationsRef.current = enrichedApps;
      }
    } catch (error) {
      console.error('Error loading applications:', error);
    } finally {
      setLoading(false);
    }
  }, [student]);

  // Recharger les candidatures à chaque changement du profil student
  useEffect(() => {
    if (!student) return;
    loadApplications();
  }, [student, loadApplications]);

  // Mise à jour de l'heure courante toutes les minutes (pour affichage temps relatif)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  // Ecouter les changements de stockage local (ex : nouvelles candidatures)
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'applications') {
        loadApplications();

        try {
          const newApps = JSON.parse(e.newValue || '[]');
          const oldApps = JSON.parse(e.oldValue || '[]');

          if (newApps.length > oldApps.length) {
            const newCount = newApps.length - oldApps.length;
            showNotification(`${newCount} new application${newCount > 1 ? 's' : ''} added!`);
          }
        } catch {
          // ignore parsing error
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);

    // Polling au cas où (rafraîchissement automatique)
    const pollingInterval = setInterval(() => {
      loadApplications();
    }, 2000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(pollingInterval);
    };
  }, [loadApplications, showNotification]);

  // Formatage du temps relatif (ex : "3 min ago", "Yesterday", ...)
  const formatRelativeTime = useCallback((timestamp, currentTimeValue) => {
    if (!timestamp) return '';

    const time = new Date(timestamp).getTime();
    const diffMs = currentTimeValue - time;

    const diffMin = Math.floor(diffMs / (1000 * 60));
    const diffH = Math.floor(diffMin / 60);
    const diffDays = Math.floor(diffH / 24);

    if (diffMin < 1) return 'Just now';
    if (diffMin < 60) return `${diffMin} min ago`;
    if (diffH < 24) return `${diffH} hours ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;

    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  }, []);

  // Définition du style du statut de candidature
  const getStatusInfo = useCallback((status) => {
    switch ((status || '').toLowerCase()) {
      case 'accepted':
        return {
          bg: 'bg-green-100',
          text: 'text-green-700',
          border: 'border-green-400',
          label: 'Accepted',
        };
      case 'rejected':
        return {
          bg: 'bg-red-100',
          text: 'text-red-700',
          border: 'border-red-400',
          label: 'Rejected',
        };
      case 'under review':
        return {
          bg: 'bg-yellow-100',
          text: 'text-yellow-700',
          border: 'border-yellow-400',
          label: 'Under review',
        };
      case 'interview scheduled':
        return {
          bg: 'bg-purple-100',
          text: 'text-purple-700',
          border: 'border-purple-400',
          label: 'Interview scheduled',
        };
      default:
        return {
          bg: 'bg-blue-100',
          text: 'text-blue-700',
          border: 'border-blue-400',
          label: 'Received',
        };
    }
  }, []);

  // Redirection vers la page détail de l'offre
  const handleSeeOffer = useCallback(
    (offerId) => {
      navigate(`/student/offers/${offerId}`);
    },
    [navigate]
  );

  // Voir le profil de l'entreprise (modal)
  const handleSeeCompanyProfile = useCallback((application) => {
    setSelectedCompany(application.companyData);
    setActiveTab('overview');
    setShowCompanyModal(true);
  }, []);

  // Fermer la modal
  const closeCompanyModal = () => {
    setShowCompanyModal(false);
    setSelectedCompany(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="grid grid-cols-[224px_1fr]">
          <SidebarStudent />
          <div className="flex flex-col items-center justify-center w-full">
            <HeaderStudent />
            <div className="text-center mt-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading your applications...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Modal du profil entreprise - SANS HEADER AVEC GRADIENT */}
      {showCompanyModal && selectedCompany && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto mt-30">
            <div className="p-6 mb-5">
              {/* Header avec bouton de fermeture SEULEMENT */}
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-5">Company Profile</h2>
                <button
                  onClick={closeCompanyModal}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Informations de base - SANS HEADER GRADIENT */}
              <div className="px-2">
                {/* Logo et nom de l'entreprise */}
                <div className="flex items-center space-x-4 mb-6">
                  {selectedCompany.logo ? (
                    <img
                      src={selectedCompany.logo}
                      alt={`${selectedCompany.name} logo`}
                      className="w-20 h-20 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">
                      <Building className="w-10 h-10 text-blue-600" />
                    </div>
                  )}
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">{selectedCompany.name}</h1>
                    <p className="text-gray-600">{selectedCompany.email}</p>
                  </div>
                </div>

                {/* Contact info rapide */}
                <div className="flex flex-wrap gap-4 text-gray-600 mb-6">
                  <span className="flex items-center gap-2">
                    <Mail size={16} />
                    {selectedCompany.email}
                  </span>
                  <span className="flex items-center gap-2">
                    <Phone size={16} />
                    {selectedCompany.phone}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin size={16} />
                    {selectedCompany.address}
                  </span>
                </div>

                {/* Onglets */}
                <div className="border-b border-gray-200 mb-6">
                  <nav className="-mb-px flex space-x-6">
                    <button
                      onClick={() => setActiveTab('overview')}
                      className={`py-2 px-1 border-b-2 font-medium text-sm ${
                        activeTab === 'overview'
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      Overview
                    </button>
                    <button
                      onClick={() => setActiveTab('specialties')}
                      className={`py-2 px-1 border-b-2 font-medium text-sm ${
                        activeTab === 'specialties'
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      Specialties
                    </button>
                    <button
                      onClick={() => setActiveTab('partners')}
                      className={`py-2 px-1 border-b-2 font-medium text-sm ${
                        activeTab === 'partners'
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      Partners
                    </button>
                  </nav>
                </div>

                {/* Contenu des onglets */}
                <div className="mt-4">
                  {activeTab === 'overview' && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <Building size={18} />
                          About Us
                        </h3>
                        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                            {selectedCompany.about}
                          </p>
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                          <div className="flex items-center gap-3">
                            <Target className="w-6 h-6 text-blue-600" />
                            <div>
                              <h4 className="font-medium text-gray-900">Specialties</h4>
                              <p className="text-gray-600 text-sm">
                                {selectedCompany.specialties?.length || 0} areas
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="bg-green-50 rounded-lg p-4 border border-green-100">
                          <div className="flex items-center gap-3">
                            <Users className="w-6 h-6 text-green-600" />
                            <div>
                              <h4 className="font-medium text-gray-900">Partners</h4>
                              <p className="text-gray-600 text-sm">
                                {selectedCompany.partners?.length || 0} partners
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'specialties' && (
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <Target size={18} />
                        Our Specialties
                      </h3>
                      <div className="space-y-3">
                        {selectedCompany.specialties && selectedCompany.specialties.length > 0 ? (
                          selectedCompany.specialties.map((specialty, index) => (
                            <div
                              key={index}
                              className="bg-white border border-gray-200 rounded-lg p-3 hover:shadow-sm transition-shadow"
                            >
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                  <Target className="w-4 h-4 text-blue-600" />
                                </div>
                                <p className="text-gray-700">{specialty}</p>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-6">
                            <div className="w-12 h-12 mx-auto text-gray-300 mb-3">
                              <Target className="w-full h-full" />
                            </div>
                            <p className="text-gray-500">No specialties listed</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {activeTab === 'partners' && (
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <Users size={18} />
                        Our Partners
                      </h3>
                      <div className="space-y-3">
                        {selectedCompany.partners && selectedCompany.partners.length > 0 ? (
                          selectedCompany.partners.map((partner, index) => (
                            <div
                              key={index}
                              className="bg-white border border-gray-200 rounded-lg p-3 hover:shadow-sm transition-shadow"
                            >
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                                  <Building className="w-4 h-4 text-gray-600" />
                                </div>
                                <p className="text-gray-700">{partner}</p>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-6">
                            <div className="w-12 h-12 mx-auto text-gray-300 mb-3">
                              <Users className="w-full h-full" />
                            </div>
                            <p className="text-gray-500">No partners listed</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Contact Information */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-1 flex items-center gap-2">
                          <Mail size={16} />
                          Email
                        </h4>
                        <p className="text-gray-700 ml-6">{selectedCompany.email}</p>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 mb-1 flex items-center gap-2">
                          <Phone size={16} />
                          Phone
                        </h4>
                        <p className="text-gray-700 ml-6">{selectedCompany.phone}</p>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 mb-1 flex items-center gap-2">
                          <MapPin size={16} />
                          Address
                        </h4>
                        <p className="text-gray-700 ml-6">{selectedCompany.address}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Boutons d'action */}
                <div className="mt-8 pt-6 border-t border-gray-200 flex justify-end">
                  <button
                    onClick={closeCompanyModal}
                    className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ApplicationStudent reste dans ton style original */}
      <div className="grid grid-cols-[224px_1fr]">
        <SidebarStudent />
        <div>
          <HeaderStudent />
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-gray-900">My Applications</h1>
            </div>

            <div className="bg-white rounded-lg shadow">
              <div className="grid grid-cols-12 gap-4 p-4 border-b bg-gray-50 text-sm font-medium text-gray-500 uppercase tracking-wider">
                <div className="col-span-4">Offer's Name</div>
                <div className="col-span-2 text-center">See offer</div>
                <div className="col-span-3 text-center">Status</div>
                <div className="col-span-3 text-center">Company's Profile</div>
              </div>

              {applications.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-24 h-24 mx-auto text-gray-300 mb-4">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1"
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-400 mb-2">No applications yet</h3>
                  <p className="text-gray-500 text-sm mb-6">
                    Apply to internship offers to see them here.
                  </p>
                  <button
                    onClick={() => navigate('/student/offers')}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Browse Offers
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {applications.map((application) => {
                    const statusInfo = getStatusInfo(application.status);
                    const isRecent = currentTime - application.appliedDate < 5 * 60 * 1000;

                    return (
                      <div
                        key={application.id}
                        className="grid grid-cols-12 gap-4 p-4 hover:bg-gray-50 transition-colors"
                      >
                        <div className="col-span-4">
                          <div className="flex items-start gap-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-medium text-gray-900">
                                  {application.offerTitle}
                                </h3>
                                {isRecent && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                                    NEW
                                  </span>
                                )}
                              </div>

                              <span className="text-xs text-gray-400 mt-1">
                                Applied {formatRelativeTime(application.appliedDate, currentTime)}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="col-span-2 flex items-center justify-center">
                          <button
                            onClick={() => handleSeeOffer(application.offerId)}
                            className="flex items-center gap-2 px-3 py-1.5 text-white bg-blue-600 hover:bg-blue-800 text-sm font-medium rounded-md transition-colors"
                          >
                            Details
                          </button>
                        </div>

                        <div className="col-span-3 flex items-center justify-center">
                          <span
                            className={`
                              px-3 py-1 
                              rounded-full 
                              text-sm font-semibold
                              border
                              ${statusInfo.bg}
                              ${statusInfo.text}
                              ${statusInfo.border}
                            `}
                          >
                            {statusInfo.label}
                          </span>
                          {application.status?.toLowerCase() === 'interview scheduled' && (
                            <span className="ml-2 text-xs text-gray-500">Scheduled</span>
                          )}
                        </div>

                        <div className="col-span-3 flex items-center justify-center">
                          <button
                            onClick={() => handleSeeCompanyProfile(application)}
                            className="flex items-center gap-2 px-3 py-1.5 text-white bg-blue-600 hover:bg-blue-800 text-sm font-medium rounded-md transition-colors"
                          >
                            See profile
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
