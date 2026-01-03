import { MoreVertical } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function OfferCard({ offer }) {
  const [open, setOpen] = useState(false);
  const cardRef = useRef(null);
  const navigate = useNavigate();

  const [offerStatus, setOfferStatus] = useState(() => {
    const offers = JSON.parse(localStorage.getItem('offers') || '[]');
    const storedOffer = offers.find((o) => o.id === offer.id);
    return storedOffer ? storedOffer.status : offer.status;
  });

  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setNow(Date.now());
    }, 60000);
    return () => clearInterval(intervalId);
  }, []);

  const statusColors = {
    Live: 'bg-green-100 text-green-700',
    Closed: 'bg-red-100 text-red-700',
    Archived: 'bg-blue-100 text-blue-700',
  };

  useEffect(() => {
    function handleClickOutside(e) {
      if (cardRef.current && !cardRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function timeAgo(postedAt) {
    if (!postedAt) return 'Just now';

    const timestamp = typeof postedAt === 'number' ? postedAt : Date.parse(postedAt);
    if (isNaN(timestamp)) return 'Invalid date';

    const seconds = Math.floor((now - timestamp) / 1000);
    if (seconds < 60) return 'Just now';

    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} min ago`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;

    const days = Math.floor(hours / 24);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  }

  function updateOfferStatus(newStatus) {
    setOfferStatus(newStatus);

    const offers = JSON.parse(localStorage.getItem('offers') || '[]');
    const updatedOffers = offers.map((o) => (o.id === offer.id ? { ...o, status: newStatus } : o));
    localStorage.setItem('offers', JSON.stringify(updatedOffers));
  }

  function handleClose() {
    updateOfferStatus('Closed');
    setOpen(false);
  }

  function handleReopen() {
    updateOfferStatus('Live');
    setOpen(false);
  }

  function handleArchive() {
    updateOfferStatus('Archived');
    setOpen(false);
  }

  function handleView() {
    navigate(`/offers/${offer.id}`);
  }

  function handleModify() {
    navigate(`/offers/edit/${offer.id}`);
  }

  function handleDelete() {
    const confirmed = window.confirm(
      'Are you sure you want to delete this offer? This action cannot be undone.'
    );
    if (!confirmed) return;

    const offers = JSON.parse(localStorage.getItem('offers') || '[]');
    const filteredOffers = offers.filter((o) => o.id !== offer.id);
    localStorage.setItem('offers', JSON.stringify(filteredOffers));

    setOpen(false);
    navigate('/company/offers');
  }

  return (
    <div
      ref={cardRef}
      className="bg-white rounded-lg shadow p-5 relative cursor-pointer hover:shadow-md transition-shadow"
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
        className="absolute top-4 right-4 cursor-pointer"
        aria-label="More options"
      >
        <MoreVertical size={18} />
      </button>

      {open && (
        <div className="absolute right-4 top-10 bg-white border rounded shadow text-sm z-10 w-40">
          <button
            onClick={() => {
              handleModify();
              setOpen(false);
            }}
            className="block px-4 py-2 hover:bg-gray-100 w-full text-left cursor-pointer"
          >
            Modify offer
          </button>

          <button
            onClick={handleClose}
            className="block px-4 py-2 hover:bg-gray-100 w-full text-left cursor-pointer"
          >
            Close offer
          </button>
          <button
            onClick={handleReopen}
            className="block px-4 py-2 hover:bg-gray-100 w-full text-left cursor-pointer"
          >
            Reopen offer
          </button>
          <button
            onClick={handleArchive}
            className="block px-4 py-2 hover:bg-gray-100 w-full text-left cursor-pointer"
          >
            Archive offer
          </button>

          <button
            onClick={handleView}
            className="block px-4 py-2 hover:bg-gray-100 w-full text-left cursor-pointer"
          >
            View offer
          </button>
          <button
            onClick={handleDelete}
            className="block px-4 py-2 text-red-600 hover:bg-red-100 w-full text-left cursor-pointer"
          >
            Delete offer
          </button>
        </div>
      )}

      <h3 className="font-semibold text-lg mb-2">{offer.title}</h3>

      <div className="flex gap-2 mb-3">
        <span className={`px-2 py-1 rounded-full text-xs ${statusColors[offerStatus]}`}>
          {offerStatus}
        </span>
        <span className="px-2 py-1 border rounded-full text-xs">{offer.type}</span>
      </div>

      <p className="text-sm text-gray-500 mb-2">posted {timeAgo(offer.postedAt)}</p>

      <p className="text-sm text-gray-600">Applicants : {offer.applicants}</p>
    </div>
  );
}

//api

// import { useState, useRef, useEffect, useCallback } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';

// export default function OfferDetails() {
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [offer, setOffer] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const menuRef = useRef(null);
//   const [now, setNow] = useState(() => Date.now());

//   const statusColors = {
//     Live: 'bg-green-100 text-green-700',
//     Closed: 'bg-red-100 text-red-700',
//     Archived: 'bg-blue-100 text-blue-700',
//   };

//   useEffect(() => {
//     const intervalId = setInterval(() => setNow(Date.now()), 60000);
//     return () => clearInterval(intervalId);
//   }, []);

//   const timeAgo = useCallback(
//     (postedAt) => {
//       if (!postedAt) return 'Just now';
//       const timestamp = typeof postedAt === 'number' ? postedAt : Date.parse(postedAt);
//       if (isNaN(timestamp)) return 'Invalid date';

//       const seconds = Math.floor((now - timestamp) / 1000);
//       if (seconds < 60) return 'Just now';
//       const minutes = Math.floor(seconds / 60);
//       if (minutes < 60) return `${minutes} min ago`;
//       const hours = Math.floor(minutes / 60);
//       if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
//       const days = Math.floor(hours / 24);
//       if (days < 30) return `${days} day${days > 1 ? 's' : ''} ago`;
//       const months = Math.floor(days / 30);
//       if (months < 12) return `${months} month${months > 1 ? 's' : ''} ago`;
//       const years = Math.floor(months / 12);
//       return `${years} year${years > 1 ? 's' : ''} ago`;
//     },
//     [now]
//   );

//   // Fetch offer details depuis API backend
//   const fetchOffer = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(`/api/offers/${id}`);
//       if (!res.ok) throw new Error('Failed to fetch offer');
//       const data = await res.json();
//       setOffer(data);
//     } catch (error) {
//       console.error('Error fetching offer:', error);
//       setOffer(null);
//     } finally {
//       setLoading(false);
//     }
//   }, [id]);

//   useEffect(() => {
//     fetchOffer();

//     // Fermer le menu si clic extérieur
//     function handleClickOutside(e) {
//       if (menuRef.current && !menuRef.current.contains(e.target)) {
//         setMenuOpen(false);
//       }
//     }
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, [fetchOffer]);

//   // Met à jour le statut de l'offre via API PATCH
//   const updateOfferStatus = useCallback(
//     async (newStatus) => {
//       try {
//         const res = await fetch(`/api/offers/${id}`, {
//           method: 'PATCH',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ status: newStatus }),
//         });
//         if (!res.ok) throw new Error('Failed to update status');
//         const updatedOffer = await res.json();
//         setOffer(updatedOffer);
//         setMenuOpen(false);
//       } catch (error) {
//         console.error('Error updating offer status:', error);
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

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center ">
//         <p className="p-6">Loading...</p>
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
//             <h1 className="text-2xl font-bold text-gray-900">{offer.title}</h1>

//             <div className="relative" ref={menuRef}>
//               <button
//                 onClick={() => setMenuOpen(!menuOpen)}
//                 className="p-2 hover:bg-gray-100 rounded"
//               >
//                 ⋮
//               </button>

//               {menuOpen && (
//                 <div className="absolute right-0 mt-2 w-44 bg-white border rounded shadow">
//                   <button
//                     onClick={() => handleMenuAction('modify')}
//                     className="w-full px-4 py-2 text-left hover:bg-gray-50"
//                   >
//                     Modify offer
//                   </button>
//                   <button
//                     onClick={() => handleMenuAction('close')}
//                     className="w-full px-4 py-2 text-left hover:bg-gray-50"
//                   >
//                     Close offer
//                   </button>
//                   <button
//                     onClick={() => handleMenuAction('reopen')}
//                     className="w-full px-4 py-2 text-left hover:bg-gray-50"
//                   >
//                     Reopen offer
//                   </button>
//                   <button
//                     onClick={() => handleMenuAction('archive')}
//                     className="w-full px-4 py-2 text-left hover:bg-gray-50"
//                   >
//                     Archive offer
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-8">
//             <div className="md:col-span-2">
//               <h2 className="text-sm font-semibold text-gray-700 mb-2">Description</h2>
//               <p className="text-sm text-gray-600 leading-relaxed">{offer.description}</p>

//               <div className="mt-6">
//                 <h3 className="text-sm font-semibold text-gray-700 mb-1">Topic</h3>
//                 <p className="text-sm text-gray-600">{offer.topic}</p>
//               </div>
//             </div>

//             <div className="space-y-4 text-sm">
//               <div className="flex justify-between">
//                 <span className="text-gray-500">Duration</span>
//                 <span className="text-blue-600 font-medium">{offer.duration}</span>
//               </div>

//               <div className="flex justify-between">
//                 <span className="text-gray-500">Salary</span>
//                 <span className="text-blue-600 font-medium">{offer.salary}</span>
//               </div>

//               <div className="flex justify-between">
//                 <span className="text-gray-500">Visibility</span>
//                 <span className="text-blue-600 font-medium">{offer.visibility}</span>
//               </div>
//             </div>
//           </div>

//           <div className="flex flex-wrap gap-4 items-center mt-8 text-sm">
//             <span
//               className={`px-3 py-1 rounded-full font-medium ${
//                 statusColors[offer.status] || 'bg-gray-100 text-gray-700'
//               }`}
//             >
//               {offer.status}
//             </span>

//             <span className="px-3 py-1 border rounded-full text-gray-700">{offer.type}</span>

//             <span className="text-gray-500">
//               posted {timeAgo(offer.postedAt || offer.createdAt || offer.posted)}
//             </span>

//             <span className="font-medium text-gray-700">
//               Applicants :<span className="text-gray-500"> {offer.applicants}</span>
//             </span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
