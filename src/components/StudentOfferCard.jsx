import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom'; // Import Link ajouté

export default function StudentOfferCard({ offer }) {
  const [now, setNow] = useState(() => Date.now());

  // Met à jour le temps toutes les minutes
  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  function timeAgo(postedAt) {
    if (!postedAt) return 'Just now';

    const seconds = Math.floor((now - postedAt) / 1000);
    const minutes = Math.floor(seconds / 60);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} min ago`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} h ago`;

    const days = Math.floor(hours / 24);
    return `${days} d ago`;
  }

  return (
    <div className="bg-white rounded-xl border p-5 shadow-sm">
      <h3 className="font-semibold text-lg mb-1 capitalize">{offer.title}</h3>
      <p className="text-sm text-gray-500 mb-3">{offer.topic}</p>

      <div className="flex justify-between mb-3">
        <span className="px-2 py-1 text-xs border rounded-full">{offer.type}</span>
        <span className="px-2 py-1 text-xs border rounded-full">Salary : {offer.salary} DA</span>
      </div>

      <div className="flex justify-between">
        <p className="text-xs text-gray-400">posted {timeAgo(offer.postedAt)}</p>

        <Link
          to={`/student/offers/${offer.id}`} // corrigé ici avec des {}
          className="bg-blue-600 text-white text-[10px] rounded py-1 px-2 hover:bg-blue-700 cursor-pointer"
        >
          More Details
        </Link>
      </div>
    </div>
  );
}
