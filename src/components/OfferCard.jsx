// import { MoreVertical } from 'lucide-react';
// import { useState, useRef, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import  api  from '../api/apiFetch'; // Importez l'API

// export default function OfferCard({ offer, onOfferUpdated }) {
//   const [open, setOpen] = useState(false);
//   const cardRef = useRef(null);
//   const navigate = useNavigate();
//   const [offerStatus, setOfferStatus] = useState(offer.status);
//   const [now, setNow] = useState(() => Date.now());

//   const statusColors = {
//     Live: 'bg-green-100 text-green-700',
//     Closed: 'bg-red-100 text-red-700',
//     Archived: 'bg-blue-100 text-blue-700',
//   };

//   // Mettre à jour le temps en temps réel
//   useEffect(() => {
//     const intervalId = setInterval(() => {
//       setNow(Date.now());
//     }, 60000);
//     return () => clearInterval(intervalId);
//   }, []);

//   // Gérer les clics en dehors du menu
//   useEffect(() => {
//     function handleClickOutside(e) {
//       if (cardRef.current && !cardRef.current.contains(e.target)) {
//         setOpen(false);
//       }
//     }
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   function timeAgo(postedAt) {
//     if (!postedAt) return 'Just now';

//     // Si postedAt est une string (ISO), la convertir en timestamp
//     const timestamp = typeof postedAt === 'string' ? new Date(postedAt).getTime() : postedAt;

//     if (isNaN(timestamp)) return 'Invalid date';

//     const seconds = Math.floor((now - timestamp) / 1000);
//     if (seconds < 60) return 'Just now';

//     const minutes = Math.floor(seconds / 60);
//     if (minutes < 60) return `${minutes} min ago`;

//     const hours = Math.floor(minutes / 60);
//     if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;

//     const days = Math.floor(hours / 24);
//     return `${days} day${days > 1 ? 's' : ''} ago`;
//   }

//   async function updateOfferStatus(newStatus) {
//     try {
//       await api.updateOfferStatus(offer.id, newStatus);
//       setOfferStatus(newStatus);
//       if (onOfferUpdated) {
//         onOfferUpdated(); // Rafraîchir la liste
//       }
//     } catch (error) {
//       console.error('Error updating offer status:', error);
//       alert('Failed to update offer status');
//     }
//   }

//   async function handleDelete() {
//     const confirmed = window.confirm(
//       'Are you sure you want to delete this offer? This action cannot be undone.'
//     );
//     if (!confirmed) return;

//     try {
//       await api.deleteOffer(offer.id);
//       if (onOfferUpdated) {
//         onOfferUpdated(); // Rafraîchir la liste
//       }
//     } catch (error) {
//       console.error('Error deleting offer:', error);
//       alert('Failed to delete offer');
//     }
//   }

//   return (
//     <div
//       ref={cardRef}
//       className="bg-white rounded-lg shadow p-5 relative cursor-pointer hover:shadow-md transition-shadow"
//     >
//       <button
//         onClick={(e) => {
//           e.stopPropagation();
//           setOpen(!open);
//         }}
//         className="absolute top-4 right-4 cursor-pointer"
//         aria-label="More options"
//       >
//         <MoreVertical size={18} />
//       </button>

//       {open && (
//         <div className="absolute right-4 top-10 bg-white border rounded shadow text-sm z-10 w-40">
//           <button
//             onClick={() => {
//               navigate(`/offers/edit/${offer.id}`);
//               setOpen(false);
//             }}
//             className="block px-4 py-2 hover:bg-gray-100 w-full text-left cursor-pointer"
//           >
//             Modify offer
//           </button>

//           <button
//             onClick={() => updateOfferStatus('Closed')}
//             className="block px-4 py-2 hover:bg-gray-100 w-full text-left cursor-pointer"
//           >
//             Close offer
//           </button>
//           <button
//             onClick={() => updateOfferStatus('Live')}
//             className="block px-4 py-2 hover:bg-gray-100 w-full text-left cursor-pointer"
//           >
//             Reopen offer
//           </button>
//           <button
//             onClick={() => updateOfferStatus('Archived')}
//             className="block px-4 py-2 hover:bg-gray-100 w-full text-left cursor-pointer"
//           >
//             Archive offer
//           </button>

//           <button
//             onClick={() => navigate(`/offers/${offer.id}`)}
//             className="block px-4 py-2 hover:bg-gray-100 w-full text-left cursor-pointer"
//           >
//             View offer
//           </button>
//           <button
//             onClick={handleDelete}
//             className="block px-4 py-2 text-red-600 hover:bg-red-100 w-full text-left cursor-pointer"
//           >
//             Delete offer
//           </button>
//         </div>
//       )}

//       <h3 className="font-semibold text-lg mb-2">{offer.title}</h3>

//       <div className="flex gap-2 mb-3">
//         <span className={`px-2 py-1 rounded-full text-xs ${statusColors[offerStatus]}`}>
//           {offerStatus}
//         </span>
//         <span className="px-2 py-1 border rounded-full text-xs">{offer.type}</span>
//       </div>

//       <p className="text-sm text-gray-500 mb-2">
//         posted {timeAgo(offer.createdAt || offer.postedAt)}
//       </p>

//       <p className="text-sm text-gray-600">Applicants : {offer.applicantCount || 0}</p>
//     </div>
//   );
// }

//sans apiFetch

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
