import { useEffect, useState } from 'react';
import {
  PenTool,
  BarChart2,
  Megaphone,
  Wallet,
  Cpu,
  Code2,
  Briefcase,
  Users,
  ArrowRight,
} from 'lucide-react';

const MOCK_DATA = [
  { name: 'Design', jobs: 235 },
  { name: 'Sales', jobs: 765 },
  { name: 'Marketing', jobs: 120 },
  { name: 'Finance', jobs: 325 },
  { name: 'Technology', jobs: 435 },
  { name: 'Web Development', jobs: 542 },
  { name: 'Business', jobs: 211 },
  { name: 'Human Resource', jobs: 345 },
];

function Specialities() {
  const [specialties, setSpecialties] = useState([]);

  const icons = {
    Design: <PenTool size={30} />,
    Sales: <BarChart2 size={30} />,
    Marketing: <Megaphone size={30} />,
    Finance: <Wallet size={30} />,
    Technology: <Cpu size={30} />,
    'Web Development': <Code2 size={30} />,
    Business: <Briefcase size={30} />,
    'Human Resource': <Users size={30} />,
  };

  useEffect(() => {
    // 🔹 مؤقتاً: fake backend
    setTimeout(() => {
      setSpecialties(MOCK_DATA); //ki tji tlinki badlo b => fetch('/api/specialties')//.then(res => res.json())// .then(data => setSpecialties(data));
    }, 300);
  }, []);

  return (
    <div className="py-16 px-8 mx-30">
      <h2 className="text-5xl font-semibold mb-10 text-[#2563eb]">Explore specialties</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {specialties.map((spec, i) => (
          <div
            key={i}
            className="
              group bg-white p-6 rounded-xl border shadow-sm
              transition-all duration-300 cursor-pointer
              hover:bg-[#2563eb] hover:-translate-y-[5px] hover:border-[#2563eb]
            "
          >
            <div className="text-[#2563eb] mb-5 group-hover:text-white transition">
              {icons[spec.name]}
            </div>

            <h3 className="group-hover:text-white transition text-xl font-bold mb-2">
              {spec.name}
            </h3>

            <p className="text-sm group-hover:text-blue-100 transition text-gray-500 flex items-center justify-between">
              {spec.jobs} jobs available
              <ArrowRight
                className="group-hover:text-white transition group-hover:translate-x-1"
                size={16}
              />
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Specialities;
