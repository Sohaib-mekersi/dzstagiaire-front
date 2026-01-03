import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaChevronDown } from 'react-icons/fa';

export default function AddOffer() {
  const navigate = useNavigate();

  const topicOptions = [
    { value: 'Design', label: 'Design' },
    { value: 'AI', label: 'AI' },
    { value: 'Web Development', label: 'Web Development' },
    { value: 'Mobile Development', label: 'Mobile Development' },
    { value: 'cybersecurity', label: 'Cybersecurity' },
  ];

  const specialtyOptions = [
    { value: 'Frontend', label: 'Frontend' },
    { value: 'Backend', label: 'Backend' },
    { value: 'Fullstack', label: 'Fullstack' },
    { value: 'Data-Engineering', label: 'Data Engineering' },
    { value: 'Cloud-Computing', label: 'Cloud Computing' },
  ];

  const typeOptions = [
    { value: 'Internship', label: 'Internship' },
    { value: 'PFE', label: 'PFE' },
    { value: 'Entry-level job', label: 'Entry-level job' },
  ];

  const statusOptions = [
    { value: 'Archived', label: 'Archived' },
    { value: 'Live', label: 'Live' },
    { value: 'Closed', label: 'Closed' },
  ];

  const [formData, setFormData] = useState({
    title: '',
    topic: '',
    specialty: '',
    type: '',
    status: '',
    duration: '',
    salary: '',
    description: '',
    visibility: 'everyone',
    selectedPartners: [],
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // في AddOffer.jsx - أضف هذه الدالة
  const handleSubmit = (e) => {
    e.preventDefault();

    const newOffer = {
      id: Date.now(),
      title: formData.title,
      topic: formData.topic,
      specialty: formData.specialty,
      type: formData.type,
      status: formData.status,
      duration: formData.duration,
      salary: formData.salary,
      description: formData.description,
      visibility: formData.visibility,
      postedAt: Date.now(), // <-- هنا أضفت الوقت الحالي كـ timestamp
      applicants: 0,
      selectedPartners: formData.selectedPartners || [],
    };

    const existingOffers = JSON.parse(localStorage.getItem('offers') || '[]');
    const updatedOffers = [...existingOffers, newOffer];
    localStorage.setItem('offers', JSON.stringify(updatedOffers));

    navigate('/company/offers');
  };

  const handleCancel = () => {
    if (window.confirm('Are you sure you want to cancel? All changes will be lost.')) {
      navigate('/company/offers'); // أو navigate('/offers-company')
    }
  };

  const partners = ['Estin', 'Esi Alger', 'Ensia', 'Esi Sba'];

  return (
    <div className="min-h-screen bg-gray-50 -mt-18">
      <div className="p-6 max-w-5xl mx-auto ">
        <div className="mb-6 mt-5">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                clipRule="evenodd"
              />
            </svg>
            Back to offers
          </button>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Add an offer</h1>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter offer title"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Topic</label>
              <div className="relative">
                <select
                  value={formData.topic}
                  onChange={(e) => handleChange('topic', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer text-gray-500"
                  required
                >
                  <option value="">Select a topic</option>
                  {topicOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <div className="absolute top-1/2 right-3 -translate-y-1/2 pointer-events-none">
                  <FaChevronDown size={12} className="text-gray-500" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Specialty</label>
              <div className="relative">
                <select
                  value={formData.specialty}
                  onChange={(e) => handleChange('specialty', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer text-gray-500"
                  required
                >
                  <option value="">Select a specialty</option>
                  {specialtyOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <div className="absolute top-1/2 right-3 -translate-y-1/2 pointer-events-none">
                  <FaChevronDown size={12} className="text-gray-500" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
              <div className="relative">
                <select
                  value={formData.type}
                  onChange={(e) => handleChange('type', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer text-gray-500"
                  required
                >
                  <option value="">Select type</option>
                  {typeOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <div className="absolute top-1/2 right-3 -translate-y-1/2 pointer-events-none">
                  <FaChevronDown size={12} className="text-gray-500" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <div className="relative">
                <select
                  value={formData.status}
                  onChange={(e) => handleChange('status', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer text-gray-500"
                  required
                >
                  <option value="">Select status</option>
                  {statusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <div className="absolute top-1/2 right-3 -translate-y-1/2 pointer-events-none">
                  <FaChevronDown size={12} className="text-gray-500" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
              <input
                type="text"
                value={formData.duration}
                onChange={(e) => handleChange('duration', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., 3 months"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Salary</label>
              <div className="flex items-center gap-2 relative">
                <input
                  type="text"
                  value={formData.salary}
                  onChange={(e) => handleChange('salary', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., 30,000"
                  required
                />
                <span className="text-gray-500 font-medium absolute right-2 text-[12px]">DA</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              rows={6}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Detailed description of the offer..."
              required
            />
          </div>

          <div>
            <p className="text-sm font-medium text-gray-700 mb-4">The offer is visible to :</p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 cursor-pointer">
                <div className="w-5 h-5 flex items-center justify-center">
                  <input
                    type="radio"
                    name="visibility"
                    value="everyone"
                    checked={formData.visibility === 'everyone'}
                    onChange={(e) => handleChange('visibility', e.target.value)}
                    className="w-4 h-4 text-blue-600"
                  />
                </div>
                <span className="text-gray-700">• Everyone</span>
              </div>

              <div className="flex items-center gap-3 cursor-pointer">
                <div className="w-5 h-5 flex items-center justify-center">
                  <input
                    type="radio"
                    name="visibility"
                    value="partner"
                    checked={formData.visibility === 'partner'}
                    onChange={(e) => handleChange('visibility', e.target.value)}
                    className="w-4 h-4 text-blue-600"
                  />
                </div>
                <span className="text-gray-700">• Partner institution's students</span>
              </div>
            </div>

            <hr className="my-6 border-gray-300" />

            {formData.visibility === 'partner' && (
              <div className="mt-6">
                <h3 className="text-sm font-medium text-gray-700 mb-4">
                  Select Partner Institutions:
                </h3>

                <div className="border border-gray-300 rounded-lg overflow-hidden">
                  <div className="grid grid-cols-2 bg-gray-50 border-b border-gray-300">
                    <div className="px-4 py-3 text-sm font-medium text-gray-700">Institution</div>
                    <div className="px-4 py-3 text-sm font-medium text-gray-700 text-center">
                      Select
                    </div>
                  </div>

                  <div className="divide-y divide-gray-200">
                    {partners.map((partner) => (
                      <div key={partner} className="grid grid-cols-2 hover:bg-gray-50">
                        <div className="px-4 py-3 text-sm text-gray-700 flex items-center">
                          {partner}
                        </div>
                        <div className="px-4 py-3 flex justify-center items-center">
                          <input
                            type="checkbox"
                            checked={formData.selectedPartners?.includes(partner) || false}
                            onChange={(e) => {
                              const newPartners = e.target.checked
                                ? [...(formData.selectedPartners || []), partner]
                                : (formData.selectedPartners || []).filter((p) => p !== partner);
                              handleChange('selectedPartners', newPartners);
                            }}
                            className="w-4 h-4 text-blue-600 cursor-pointer"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      if (formData.selectedPartners?.length === partners.length) {
                        handleChange('selectedPartners', []);
                      } else {
                        handleChange('selectedPartners', [...partners]);
                      }
                    }}
                    className="text-sm text-blue-600 hover:text-blue-800 cursor-pointer"
                  >
                    {formData.selectedPartners?.length === partners.length
                      ? 'Deselect All'
                      : 'Select All'}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-4 pt-8 border-t">
            <button
              type="button"
              onClick={handleCancel}
              className="px-5 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Add offer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}


//avec api

// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { FaChevronDown } from 'react-icons/fa';
// import { apiFetch } from '../../../api/apiFetch'; // Import apiFetch

// export default function AddOffer() {
//   const navigate = useNavigate();

//   const topicOptions = [
//     { value: 'Design', label: 'Design' },
//     { value: 'AI', label: 'AI' },
//     { value: 'Web Development', label: 'Web Development' },
//     { value: 'Mobile Development', label: 'Mobile Development' },
//     { value: 'cybersecurity', label: 'Cybersecurity' },
//   ];

//   const specialtyOptions = [
//     { value: 'Frontend', label: 'Frontend' },
//     { value: 'Backend', label: 'Backend' },
//     { value: 'Fullstack', label: 'Fullstack' },
//     { value: 'Data-Engineering', label: 'Data Engineering' },
//     { value: 'Cloud-Computing', label: 'Cloud Computing' },
//   ];

//   const typeOptions = [
//     { value: 'Internship', label: 'Internship' },
//     { value: 'PFE', label: 'PFE' },
//     { value: 'Entry-level job', label: 'Entry-level job' },
//   ];

//   const statusOptions = [
//     { value: 'Archived', label: 'Archived' },
//     { value: 'Live', label: 'Live' },
//     { value: 'Closed', label: 'Closed' },
//   ];

//   const [formData, setFormData] = useState({
//     title: '',
//     topic: '',
//     specialty: '',
//     type: '',
//     status: '',
//     duration: '',
//     salary: '',
//     description: '',
//     visibility: 'everyone',
//     selectedPartners: [],
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleChange = (field, value) => {
//     setFormData((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     try {
//       // Créer l'objet offre pour le backend
//       const offerData = {
//         title: formData.title,
//         topic: formData.topic,
//         specialty: formData.specialty,
//         type: formData.type,
//         status: formData.status,
//         duration: formData.duration,
//         salary: formData.salary,
//         description: formData.description,
//         visibility: formData.visibility,
//         selectedPartners: formData.selectedPartners || [],
//         postedAt: new Date().toISOString(),
//         applicants: 0,
//         companyId: localStorage.getItem('companyId') || 'current-company', // À adapter selon ton auth
//       };

//       // Envoyer au backend
//       const response = await apiFetch('/offers', {
//         method: 'POST',
//         body: offerData,
//       });

//       console.log('Offer created successfully:', response);

//       // Sauvegarder aussi localement (pour l'état offline)
//       const existingOffers = JSON.parse(localStorage.getItem('offers') || '[]');
//       const newOffer = {
//         ...offerData,
//         id: response.id || Date.now(), // Utiliser l'ID du backend si disponible
//       };
//       const updatedOffers = [...existingOffers, newOffer];
//       localStorage.setItem('offers', JSON.stringify(updatedOffers));

//       // Rediriger vers la page des offres
//       navigate('/company/offers');

//     } catch (err) {
//       console.error('Error creating offer:', err);
//       setError(err.message || 'Failed to create offer. Please try again.');

//       // Fallback: sauvegarder localement si le backend échoue
//       const newOffer = {
//         id: Date.now(),
//         title: formData.title,
//         topic: formData.topic,
//         specialty: formData.specialty,
//         type: formData.type,
//         status: formData.status,
//         duration: formData.duration,
//         salary: formData.salary,
//         description: formData.description,
//         visibility: formData.visibility,
//         postedAt: new Date().toISOString(),
//         applicants: 0,
//         selectedPartners: formData.selectedPartners || [],
//       };

//       const existingOffers = JSON.parse(localStorage.getItem('offers') || '[]');
//       const updatedOffers = [...existingOffers, newOffer];
//       localStorage.setItem('offers', JSON.stringify(updatedOffers));

//       alert('Offer saved locally. Backend error: ' + err.message);
//       navigate('/company/offers');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCancel = () => {
//     if (window.confirm('Are you sure you want to cancel? All changes will be lost.')) {
//       navigate('/company/offers');
//     }
//   };

//   const partners = ['Estin', 'Esi Alger', 'Ensia', 'Esi Sba'];

//   return (
//     <div className="min-h-screen bg-gray-50 -mt-18">
//       <div className="p-6 max-w-5xl mx-auto ">
//         <div className="mb-6 mt-5">
//           <button
//             onClick={() => navigate(-1)}
//             className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 cursor-pointer"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-5 w-5"
//               viewBox="0 0 20 20"
//               fill="currentColor"
//             >
//               <path
//                 fillRule="evenodd"
//                 d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
//                 clipRule="evenodd"
//               />
//             </svg>
//             Back to offers
//           </button>
//         </div>

//         <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Add an offer</h1>

//         {error && (
//           <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-8">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
//               <div className="relative">
//                 <input
//                   type="text"
//                   value={formData.title}
//                   onChange={(e) => handleChange('title', e.target.value)}
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                   placeholder="Enter offer title"
//                   required
//                   disabled={loading}
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Topic</label>
//               <div className="relative">
//                 <select
//                   value={formData.topic}
//                   onChange={(e) => handleChange('topic', e.target.value)}
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer text-gray-500"
//                   required
//                   disabled={loading}
//                 >
//                   <option value="">Select a topic</option>
//                   {topicOptions.map((option) => (
//                     <option key={option.value} value={option.value}>
//                       {option.label}
//                     </option>
//                   ))}
//                 </select>
//                 <div className="absolute top-1/2 right-3 -translate-y-1/2 pointer-events-none">
//                   <FaChevronDown size={12} className="text-gray-500" />
//                 </div>
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Specialty</label>
//               <div className="relative">
//                 <select
//                   value={formData.specialty}
//                   onChange={(e) => handleChange('specialty', e.target.value)}
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer text-gray-500"
//                   required
//                   disabled={loading}
//                 >
//                   <option value="">Select a specialty</option>
//                   {specialtyOptions.map((option) => (
//                     <option key={option.value} value={option.value}>
//                       {option.label}
//                     </option>
//                   ))}
//                 </select>
//                 <div className="absolute top-1/2 right-3 -translate-y-1/2 pointer-events-none">
//                   <FaChevronDown size={12} className="text-gray-500" />
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
//               <div className="relative">
//                 <select
//                   value={formData.type}
//                   onChange={(e) => handleChange('type', e.target.value)}
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer text-gray-500"
//                   required
//                   disabled={loading}
//                 >
//                   <option value="">Select type</option>
//                   {typeOptions.map((option) => (
//                     <option key={option.value} value={option.value}>
//                       {option.label}
//                     </option>
//                   ))}
//                 </select>
//                 <div className="absolute top-1/2 right-3 -translate-y-1/2 pointer-events-none">
//                   <FaChevronDown size={12} className="text-gray-500" />
//                 </div>
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
//               <div className="relative">
//                 <select
//                   value={formData.status}
//                   onChange={(e) => handleChange('status', e.target.value)}
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer text-gray-500"
//                   required
//                   disabled={loading}
//                 >
//                   <option value="">Select status</option>
//                   {statusOptions.map((option) => (
//                     <option key={option.value} value={option.value}>
//                       {option.label}
//                     </option>
//                   ))}
//                 </select>
//                 <div className="absolute top-1/2 right-3 -translate-y-1/2 pointer-events-none">
//                   <FaChevronDown size={12} className="text-gray-500" />
//                 </div>
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
//               <input
//                 type="text"
//                 value={formData.duration}
//                 onChange={(e) => handleChange('duration', e.target.value)}
//                 className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 placeholder="e.g., 3 months"
//                 required
//                 disabled={loading}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Salary</label>
//               <div className="flex items-center gap-2 relative">
//                 <input
//                   type="text"
//                   value={formData.salary}
//                   onChange={(e) => handleChange('salary', e.target.value)}
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                   placeholder="e.g., 30,000"
//                   required
//                   disabled={loading}
//                 />
//                 <span className="text-gray-500 font-medium absolute right-2 text-[12px]">DA</span>
//               </div>
//             </div>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
//             <textarea
//               value={formData.description}
//               onChange={(e) => handleChange('description', e.target.value)}
//               rows={6}
//               className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               placeholder="Detailed description of the offer..."
//               required
//               disabled={loading}
//             />
//           </div>

//           <div>
//             <p className="text-sm font-medium text-gray-700 mb-4">The offer is visible to :</p>

//             <div className="space-y-3 mb-6">
//               <div className="flex items-center gap-3 cursor-pointer">
//                 <div className="w-5 h-5 flex items-center justify-center">
//                   <input
//                     type="radio"
//                     name="visibility"
//                     value="everyone"
//                     checked={formData.visibility === 'everyone'}
//                     onChange={(e) => handleChange('visibility', e.target.value)}
//                     className="w-4 h-4 text-blue-600"
//                     disabled={loading}
//                   />
//                 </div>
//                 <span className="text-gray-700">• Everyone</span>
//               </div>

//               <div className="flex items-center gap-3 cursor-pointer">
//                 <div className="w-5 h-5 flex items-center justify-center">
//                   <input
//                     type="radio"
//                     name="visibility"
//                     value="partner"
//                     checked={formData.visibility === 'partner'}
//                     onChange={(e) => handleChange('visibility', e.target.value)}
//                     className="w-4 h-4 text-blue-600"
//                     disabled={loading}
//                   />
//                 </div>
//                 <span className="text-gray-700">• Partner institution's students</span>
//               </div>
//             </div>

//             <hr className="my-6 border-gray-300" />

//             {formData.visibility === 'partner' && (
//               <div className="mt-6">
//                 <h3 className="text-sm font-medium text-gray-700 mb-4">
//                   Select Partner Institutions:
//                 </h3>

//                 <div className="border border-gray-300 rounded-lg overflow-hidden">
//                   <div className="grid grid-cols-2 bg-gray-50 border-b border-gray-300">
//                     <div className="px-4 py-3 text-sm font-medium text-gray-700">Institution</div>
//                     <div className="px-4 py-3 text-sm font-medium text-gray-700 text-center">
//                       Select
//                     </div>
//                   </div>

//                   <div className="divide-y divide-gray-200">
//                     {partners.map((partner) => (
//                       <div key={partner} className="grid grid-cols-2 hover:bg-gray-50">
//                         <div className="px-4 py-3 text-sm text-gray-700 flex items-center">
//                           {partner}
//                         </div>
//                         <div className="px-4 py-3 flex justify-center items-center">
//                           <input
//                             type="checkbox"
//                             checked={formData.selectedPartners?.includes(partner) || false}
//                             onChange={(e) => {
//                               const newPartners = e.target.checked
//                                 ? [...(formData.selectedPartners || []), partner]
//                                 : (formData.selectedPartners || []).filter((p) => p !== partner);
//                               handleChange('selectedPartners', newPartners);
//                             }}
//                             className="w-4 h-4 text-blue-600 cursor-pointer"
//                             disabled={loading}
//                           />
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 <div className="mt-4 flex justify-end">
//                   <button
//                     type="button"
//                     onClick={() => {
//                       if (formData.selectedPartners?.length === partners.length) {
//                         handleChange('selectedPartners', []);
//                       } else {
//                         handleChange('selectedPartners', [...partners]);
//                       }
//                     }}
//                     className="text-sm text-blue-600 hover:text-blue-800 cursor-pointer"
//                     disabled={loading}
//                   >
//                     {formData.selectedPartners?.length === partners.length
//                       ? 'Deselect All'
//                       : 'Select All'}
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>

//           <div className="flex justify-end gap-4 pt-8 border-t">
//             <button
//               type="button"
//               onClick={handleCancel}
//               className="px-5 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50"
//               disabled={loading}
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="px-5 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer disabled:opacity-50 flex items-center gap-2"
//               disabled={loading}
//             >
//               {loading ? (
//                 <>
//                   <svg
//                     className="animate-spin h-4 w-4 text-white"
//                     xmlns="http://www.w3.org/2000/svg"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                   >
//                     <circle
//                       className="opacity-25"
//                       cx="12"
//                       cy="12"
//                       r="10"
//                       stroke="currentColor"
//                       strokeWidth="4"
//                     ></circle>
//                     <path
//                       className="opacity-75"
//                       fill="currentColor"
//                       d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                     ></path>
//                   </svg>
//                   Creating...
//                 </>
//               ) : (
//                 'Add offer'
//               )}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }
