// import { useState, useRef, useEffect, useCallback } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import  api  from '../../../api/apiFetch'; // Importez l'API

// export default function OfferDetails() {
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [offer, setOffer] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const menuRef = useRef(null);

//   const statusColors = {
//     Live: 'bg-green-100 text-green-700',
//     Closed: 'bg-red-100 text-red-700',
//     Archived: 'bg-blue-100 text-blue-700',
//   };

//   const fetchOffer = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError(null);
//       const data = await api.getOfferById(id);
//       setOffer(data);
//     } catch (error) {
//       console.error('Error fetching offer:', error);
//       setError(error.message || 'Failed to load offer');
//     } finally {
//       setLoading(false);
//     }
//   }, [id]);

//   useEffect(() => {
//     fetchOffer();
//   }, [fetchOffer]);

//   useEffect(() => {
//     function handleClickOutside(e) {
//       if (menuRef.current && !menuRef.current.contains(e.target)) {
//         setMenuOpen(false);
//       }
//     }

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   const updateOfferStatus = useCallback(
//     async (newStatus) => {
//       try {
//         await api.updateOfferStatus(id, newStatus);
//         setOffer((prev) => (prev ? { ...prev, status: newStatus } : null));
//         setMenuOpen(false);
//       } catch (error) {
//         console.error('Error updating status:', error);
//         alert(error.message || 'Failed to update offer status');
//       }
//     },
//     [id]
//   );

//   const handleMenuAction = useCallback(
//     (action) => {
//       switch (action) {
//         case 'close':
//           updateOfferStatus('Closed');
//           break;
//         case 'reopen':
//           updateOfferStatus('Live');
//           break;
//         case 'archive':
//           updateOfferStatus('Archived');
//           break;
//         case 'modify':
//           navigate(`/edit-offer/${id}`);
//           break;
//         default:
//           break;
//       }
//     },
//     [updateOfferStatus, navigate, id]
//   );

//   const handleDelete = async () => {
//     const confirmed = window.confirm(
//       'Are you sure you want to delete this offer? This action cannot be undone.'
//     );
//     if (!confirmed) return;

//     try {
//       await api.deleteOffer(id);
//       navigate('/company/offers');
//     } catch (error) {
//       console.error('Error deleting offer:', error);
//       alert(error.message || 'Failed to delete offer');
//     }
//   };

//   const formatDate = (dateString) => {
//     if (!dateString) return 'N/A';
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric',
//     });
//   };

//   const timeAgo = (dateString) => {
//     if (!dateString) return 'Recently';

//     const date = new Date(dateString);
//     const now = new Date();
//     const diffInMs = now - date;
//     const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

//     if (diffInDays === 0) return 'Today';
//     if (diffInDays === 1) return 'Yesterday';
//     if (diffInDays < 7) return `${diffInDays} days ago`;
//     if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
//     if (diffInDays < 365) return `${Math.floor(diffInDays / 30)} months ago`;
//     return `${Math.floor(diffInDays / 365)} years ago`;
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading offer details...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
//         <div className="text-center max-w-md">
//           <div className="text-red-500 text-5xl mb-4">⚠️</div>
//           <p className="text-xl text-gray-700 mb-4">{error}</p>
//           <button
//             onClick={() => navigate(-1)}
//             className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//           >
//             Back to Offers
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (!offer) {
//     return (
//       <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
//         <div className="text-center">
//           <p className="text-xl text-gray-700 mb-4">Offer not found</p>
//           <button
//             onClick={() => navigate(-1)}
//             className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//           >
//             Back to Offers
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-6 -mt-18">
//       <div className="max-w-5xl mx-auto mt-7">
//         <button
//           onClick={() => navigate(-1)}
//           className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 cursor-pointer"
//         >
//           ← Back to offers
//         </button>

//         <div className="bg-white rounded-lg shadow p-8 mt-10">
//           <div className="flex justify-between items-start">
//             <div>
//               <h1 className="text-2xl font-bold text-gray-900">{offer.title}</h1>
//               <p className="text-gray-600 mt-1">
//                 {offer.specialty} • {offer.topic}
//               </p>
//             </div>

//             <div className="relative" ref={menuRef}>
//               <button
//                 onClick={() => setMenuOpen(!menuOpen)}
//                 className="p-2 hover:bg-gray-100 rounded text-gray-600"
//                 aria-label="More options"
//               >
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="h-6 w-6"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
//                   />
//                 </svg>
//               </button>

//               {menuOpen && (
//                 <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow-lg z-10">
//                   <button
//                     onClick={() => handleMenuAction('modify')}
//                     className="block px-4 py-3 hover:bg-gray-50 w-full text-left text-gray-700 border-b"
//                   >
//                     Modify offer
//                   </button>
//                   <button
//                     onClick={() => handleMenuAction('close')}
//                     className="block px-4 py-3 hover:bg-gray-50 w-full text-left text-gray-700 border-b"
//                   >
//                     Close offer
//                   </button>
//                   <button
//                     onClick={() => handleMenuAction('reopen')}
//                     className="block px-4 py-3 hover:bg-gray-50 w-full text-left text-gray-700 border-b"
//                   >
//                     Reopen offer
//                   </button>
//                   <button
//                     onClick={() => handleMenuAction('archive')}
//                     className="block px-4 py-3 hover:bg-gray-50 w-full text-left text-gray-700 border-b"
//                   >
//                     Archive offer
//                   </button>
//                   <button
//                     onClick={handleDelete}
//                     className="block px-4 py-3 hover:bg-red-50 w-full text-left text-red-600"
//                   >
//                     Delete offer
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-8">
//             <div className="md:col-span-2">
//               <div className="mb-6">
//                 <h2 className="text-lg font-semibold text-gray-800 mb-3">Description</h2>
//                 <p className="text-gray-700 leading-relaxed whitespace-pre-line">
//                   {offer.description || 'No description provided.'}
//                 </p>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <h3 className="text-sm font-semibold text-gray-700 mb-2">Requirements</h3>
//                   <ul className="text-sm text-gray-600 space-y-1">
//                     {offer.requirements?.map((req, index) => (
//                       <li key={index} className="flex items-start">
//                         <span className="mr-2">•</span>
//                         <span>{req}</span>
//                       </li>
//                     )) || <li className="text-gray-500">No specific requirements listed.</li>}
//                   </ul>
//                 </div>

//                 <div>
//                   <h3 className="text-sm font-semibold text-gray-700 mb-2">Responsibilities</h3>
//                   <ul className="text-sm text-gray-600 space-y-1">
//                     {offer.responsibilities?.map((resp, index) => (
//                       <li key={index} className="flex items-start">
//                         <span className="mr-2">•</span>
//                         <span>{resp}</span>
//                       </li>
//                     )) || <li className="text-gray-500">Responsibilities not specified.</li>}
//                   </ul>
//                 </div>
//               </div>
//             </div>

//             <div className="space-y-6">
//               <div className="bg-gray-50 p-5 rounded-lg">
//                 <h3 className="text-sm font-semibold text-gray-700 mb-4">Offer Details</h3>
//                 <div className="space-y-4">
//                   <div>
//                     <span className="text-xs text-gray-500 block">Type</span>
//                     <span className="text-sm font-medium text-gray-900">{offer.type}</span>
//                   </div>

//                   <div>
//                     <span className="text-xs text-gray-500 block">Duration</span>
//                     <span className="text-sm font-medium text-gray-900">{offer.duration}</span>
//                   </div>

//                   <div>
//                     <span className="text-xs text-gray-500 block">Salary</span>
//                     <span className="text-sm font-medium text-blue-600">{offer.salary}</span>
//                   </div>

//                   <div>
//                     <span className="text-xs text-gray-500 block">Location</span>
//                     <span className="text-sm font-medium text-gray-900">
//                       {offer.location || 'Not specified'}
//                     </span>
//                   </div>

//                   <div>
//                     <span className="text-xs text-gray-500 block">Visibility</span>
//                     <span className="text-sm font-medium text-gray-900">{offer.visibility}</span>
//                   </div>
//                 </div>
//               </div>

//               {offer.selectedPartners && offer.selectedPartners.length > 0 && (
//                 <div className="bg-blue-50 p-5 rounded-lg">
//                   <h3 className="text-sm font-semibold text-blue-700 mb-3">Visible to</h3>
//                   <div className="space-y-2">
//                     {offer.selectedPartners.map((partner, index) => (
//                       <div key={index} className="flex items-center text-blue-600">
//                         <svg
//                           xmlns="http://www.w3.org/2000/svg"
//                           className="h-4 w-4 mr-2"
//                           fill="none"
//                           viewBox="0 0 24 24"
//                           stroke="currentColor"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={2}
//                             d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
//                           />
//                         </svg>
//                         <span className="text-sm">{partner}</span>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="flex flex-wrap gap-4 items-center mt-8 pt-8 border-t">
//             <span
//               className={`px-3 py-1.5 rounded-full font-medium text-sm ${
//                 statusColors[offer.status] || 'bg-gray-100 text-gray-700'
//               }`}
//             >
//               {offer.status}
//             </span>

//             <span className="px-3 py-1.5 border rounded-full text-gray-700 text-sm">
//               {offer.type}
//             </span>

//             <div className="text-gray-500 text-sm">
//               <span className="font-medium">Posted:</span> {formatDate(offer.createdAt)} (
//               {timeAgo(offer.createdAt)})
//             </div>

//             <div className="text-gray-700 text-sm">
//               <span className="font-medium">Applicants:</span>
//               <span className="ml-2 px-2 py-1 bg-gray-100 rounded">
//                 {offer.applicantCount || offer.applicants || 0}
//               </span>
//             </div>

//             <div className="ml-auto">
//               <button
//                 onClick={() => navigate(`/offers/${id}/applicants`)}
//                 className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
//               >
//                 View Applicants
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

//sans apiFetch

import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function OfferDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [menuOpen, setMenuOpen] = useState(false);
  const [offer, setOffer] = useState(null);
  const [loading, setLoading] = useState(true);
  const menuRef = useRef(null);

  const statusColors = {
    Live: 'bg-green-100 text-green-700',
    Closed: 'bg-red-100 text-red-700',
    Archived: 'bg-blue-100 text-blue-700',
  };

  const fetchOffer = useCallback(() => {
    const savedOffers = localStorage.getItem('offers');
    if (savedOffers) {
      const offers = JSON.parse(savedOffers);
      const foundOffer = offers.find((o) => o.id === Number(id));
      setOffer(foundOffer);
    }
    setLoading(false);
  }, [id]);

  useEffect(() => {
    const timer = setTimeout(() => fetchOffer(), 0);

    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [fetchOffer]);

  useEffect(() => {
    const handleStorageChange = () => {
      fetchOffer();
    };

    window.addEventListener('storage', handleStorageChange);

    const interval = setInterval(fetchOffer, 1000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, [fetchOffer]);

  const updateOfferStatus = useCallback(
    (newStatus) => {
      const savedOffers = localStorage.getItem('offers');
      if (savedOffers) {
        const offers = JSON.parse(savedOffers);
        const updatedOffers = offers.map((o) =>
          o.id === Number(id) ? { ...o, status: newStatus } : o
        );
        localStorage.setItem('offers', JSON.stringify(updatedOffers));

        setOffer((prev) => (prev ? { ...prev, status: newStatus } : null));
        window.dispatchEvent(new Event('storage'));
      }
      setMenuOpen(false);
    },
    [id]
  );

  const handleMenuAction = useCallback(
    (action) => {
      switch (action) {
        case 'close':
          updateOfferStatus('Closed');
          break;
        case 'reopen':
          updateOfferStatus('Live');
          break;
        case 'archive':
          updateOfferStatus('Archived');
          break;
        case 'modify':
          navigate(`/edit-offer/${id}`);
          break;
        default:
          break;
      }
    },
    [updateOfferStatus, navigate, id]
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center ">
        <p className="p-6">Loading...</p>
      </div>
    );
  }

  if (!offer) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-700 mb-4">Offer not found</p>
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Back to Offers
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 -mt-18">
      <div className="max-w-5xl mx-auto mt-7">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 cursor-pointer"
        >
          ← Back to offers
        </button>

        <div className="bg-white rounded-lg shadow p-8 mt-10">
          <div className="flex justify-between items-start">
            <h1 className="text-2xl font-bold text-gray-900">{offer.title}</h1>

            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 hover:bg-gray-100 rounded"
              >
                ⋮
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white border rounded shadow">
                  <button
                    onClick={() => handleMenuAction('modify')}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50"
                  >
                    Modify offer
                  </button>
                  <button
                    onClick={() => handleMenuAction('close')}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50"
                  >
                    Close offer
                  </button>
                  <button
                    onClick={() => handleMenuAction('reopen')}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50"
                  >
                    Reopen offer
                  </button>
                  <button
                    onClick={() => handleMenuAction('archive')}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50"
                  >
                    Archive offer
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-8">
            <div className="md:col-span-2">
              <h2 className="text-sm font-semibold text-gray-700 mb-2">Description</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{offer.description}</p>

              <div className="mt-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-1">Topic</h3>
                <p className="text-sm text-gray-600">{offer.topic}</p>
              </div>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Duration</span>
                <span className="text-blue-600 font-medium">{offer.duration}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Salary</span>
                <span className="text-blue-600 font-medium">{offer.salary}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Visibility</span>
                <span className="text-blue-600 font-medium">{offer.visibility}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 items-center mt-8 text-sm">
            <span
              className={`px-3 py-1 rounded-full font-medium ${
                statusColors[offer.status] || 'bg-gray-100 text-gray-700'
              }`}
            >
              {offer.status}
            </span>

            <span className="px-3 py-1 border rounded-full text-gray-700">{offer.type}</span>

            <span className="text-gray-500">posted {offer.posted}</span>

            <span className="font-medium text-gray-700">
              Applicants :<span className="text-gray-500"> {offer.applicants}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
