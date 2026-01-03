import { useState, useEffect } from 'react';
import SidebarCompany from '../../../components/SidebarCompany';
import HeaderAfterSign from '../../../components/HeaderAfterSign';
import OfferCard from '../../../components/OfferCard';
import { FaChevronDown } from 'react-icons/fa';
import { Link } from 'react-router-dom';

// Fonction pour récupérer les offres depuis localStorage
const getOffersFromStorage = () => {
  const savedOffers = localStorage.getItem('offers');
  if (savedOffers) {
    return JSON.parse(savedOffers);
  }
  return []; // Si pas d'offres enregistrées, retourne un tableau vide
};

export default function OffersCompany() {
  const [offers, setOffers] = useState(() => getOffersFromStorage());
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    // Gestion des changements dans localStorage (dans d'autres onglets)
    const handleStorageChange = (event) => {
      if (event.key === 'offers') {
        setOffers(getOffersFromStorage());
      }
    };

    window.addEventListener('storage', handleStorageChange);

    // Optionnel : vérifier périodiquement localStorage (même onglet) - moins fréquent
    const intervalId = setInterval(() => {
      setOffers(getOffersFromStorage());
    }, 5000); // 5 secondes au lieu de 1 seconde

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(intervalId);
    };
  }, []);

  // Filtrer les offres selon le type sélectionné
  const filteredOffers =
    filter === 'All' ? offers : offers.filter((offer) => offer.type === filter);

  const [, forceUpdate] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      forceUpdate((n) => n + 1);
    }, 60000); // Pour le "time ago" - toutes les minutes

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="grid grid-cols-[260px_1fr]">
        <SidebarCompany />
        <div>
          <HeaderAfterSign />
          <div className="p-8">
            <div className="flex justify-between items-center mb-6">
              <div className="relative">
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="border rounded px-3 py-2 text-sm appearance-none pr-8 cursor-pointer"
                >
                  <option value="All">All</option>
                  <option value="Internship">Internship</option>
                  <option value="PFE">PFE</option>
                  <option value="Entry-level job">Entry-level job</option>
                </select>
                <div className="absolute top-1/2 right-2 -translate-y-1/2 pointer-events-none text-gray-600">
                  <FaChevronDown size={12} />
                </div>
              </div>

              <Link
                to="/add-offer"
                className="bg-blue-600 text-white px-3 py-1 rounded flex items-center gap-2 hover:bg-blue-700"
              >
                Add an offer <span className="text-lg">+</span>
              </Link>
            </div>

            {/* Liste des offres */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredOffers.length === 0 ? (
                <p className="text-gray-500 col-span-full text-center">No offers to display.</p>
              ) : (
                filteredOffers.map((offer) => <OfferCard key={offer.id} offer={offer} />)
              )}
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
// import OfferCard from '../../../components/OfferCard';
// import { FaChevronDown } from 'react-icons/fa';
// import { Link } from 'react-router-dom';
// import { apiFetch } from '../../../api/apiFetch';

// export default function OffersCompany() {
//   const [offers, setOffers] = useState([]);
//   const [filter, setFilter] = useState('All');

//   // ✅ FETCH OFFERS FROM BACKEND
//   useEffect(() => {
//     const fetchOffers = async () => {
//       try {
//         const data = await apiFetch('/api/company/offers', {
//           method: 'GET',
//         });

//         setOffers(data);
//       } catch (error) {
//         console.error('Error fetching offers:', error);
//         setOffers([]);
//       }
//     };

//     fetchOffers();
//   }, []);

//   // Filtrer les offres selon le type sélectionné
//   const filteredOffers =
//     filter === 'All' ? offers : offers.filter((offer) => offer.type === filter);

//   const [, forceUpdate] = useState(0);

//   // Pour le "time ago"
//   useEffect(() => {
//     const timer = setInterval(() => {
//       forceUpdate((n) => n + 1);
//     }, 60000);

//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="grid grid-cols-[260px_1fr]">
//         <SidebarCompany />

//         <div>
//           <HeaderAfterSign />

//           <div className="p-8">
//             <div className="flex justify-between items-center mb-6">
//               <div className="relative">
//                 <select
//                   value={filter}
//                   onChange={(e) => setFilter(e.target.value)}
//                   className="border rounded px-3 py-2 text-sm appearance-none pr-8 cursor-pointer"
//                 >
//                   <option value="All">All</option>
//                   <option value="Internship">Internship</option>
//                   <option value="PFE">PFE</option>
//                   <option value="Entry-level job">Entry-level job</option>
//                 </select>

//                 <div className="absolute top-1/2 right-2 -translate-y-1/2 pointer-events-none text-gray-600">
//                   <FaChevronDown size={12} />
//                 </div>
//               </div>

//               <Link
//                 to="/add-offer"
//                 className="bg-blue-600 text-white px-3 py-1 rounded flex items-center gap-2 hover:bg-blue-700"
//               >
//                 Add an offer <span className="text-lg">+</span>
//               </Link>
//             </div>

//             {/* Liste des offres */}
//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//               {filteredOffers.length === 0 ? (
//                 <p className="text-gray-500 col-span-full text-center">
//                   No offers to display.
//                 </p>
//               ) : (
//                 filteredOffers.map((offer) => (
//                   <OfferCard key={offer.id} offer={offer} />
//                 ))
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

