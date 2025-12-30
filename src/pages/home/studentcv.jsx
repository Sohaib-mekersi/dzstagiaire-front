// import { useState } from 'react';
import profile from '../../assets/profile.png'
import { FiEdit2, FiSave, FiX, FiPlus, FiCalendar, FiBriefcase, FiTag } from 'react-icons/fi';
function StudentCV() {
//   const [isEditing, setIsEditing] = useState(false);
//   const [cvData, setCvData] = useState({
//     studentName: '',
//     specialty: '',
//     aboutMe: '',
//     experiences: [
//       {
//         id: 1,
//         period: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
//         company: 'Company Name',
//         projectType: 'Type of project',
//         description: '',
//       },
//     ],
//   });

//   const [sidebarData, setSidebarData] = useState({
//     email: '',
//     phone: '',
//     location: '',
//     education: '',
//     skills: '',
//     languages: '',
//   });

//   const handleInputChange = (field, value, experienceId = null) => {
//     if (experienceId) {
//       setCvData((prev) => ({
//         ...prev,
//         experiences: prev.experiences.map((exp) =>
//           exp.id === experienceId ? { ...exp, [field]: value } : exp
//         ),
//       }));
//     } else {
//       setCvData((prev) => ({
//         ...prev,
//         [field]: value,
//       }));
//     }
//   };

//   const handleSidebarChange = (field, value) => {
//     setSidebarData((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   const handleSave = () => {
//     setIsEditing(false);
//     console.log('CV sauvegardé:', { ...cvData, ...sidebarData });
//   };

//   const handleCancel = () => {
//     setIsEditing(false);
//   };

//   const addExperience = () => {
//     const newId =
//       cvData.experiences.length > 0 ? Math.max(...cvData.experiences.map((exp) => exp.id)) + 1 : 1;

//     setCvData((prev) => ({
//       ...prev,
//       experiences: [
//         ...prev.experiences,
//         {
//           id: newId,
//           period: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
//           company: 'Company Name',
//           projectType: 'Type of project',
//           description: '',
//         },
//       ],
//     }));
//   };

//   const removeExperience = (id) => {
//     if (cvData.experiences.length > 1) {
//       setCvData((prev) => ({
//         ...prev,
//         experiences: prev.experiences.filter((exp) => exp.id !== id),
//       }));
//     }
//   };

  return (
    <div className="min-h-screen  p-4 md:p-6">
      <div className="bg-[#93c5fd]">
        <img src={profile}/>
        <div>
            <h1>STUDENT'S NAME</h1>
            <span>SPECIALITY</span>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 bg-[#e2e8f0]">
        <div className="bg-[#93c5fd] w-[30%]"></div>
        <div className="w-[70%] "></div>
      </div>
    </div>
  );
}

export default StudentCV;

// import { useState } from 'react';
// import { FiEdit2, FiSave, FiX, FiPlus } from 'react-icons/fi';

// function StudentCV() {
//   const [isEditing, setIsEditing] = useState(false);
//   const [cvData, setCvData] = useState({
//     studentName: "STUDENT'S NAME",
//     specialty: 'SPECIALTY',
//     aboutMe:
//       'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
//     experiences: [
//       {
//         id: 1,
//         period: 'Join 2024 - Today',
//         company: 'Company Name | 123 Anywhere, Any city ...',
//         projectType: 'Type of project | 123 Anywhere...',
//         description:
//           'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
//       },
//       {
//         id: 2,
//         period: 'Join 2024 - Today',
//         company: 'Company Name | 123 Anywhere, Any city ...',
//         projectType: 'Type of project | 123 Anywhere, Any city ...',
//         description:
//           'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
//       },
//     ],
//   });

//   const handleInputChange = (field, value, experienceId = null) => {
//     if (experienceId) {
//       setCvData((prev) => ({
//         ...prev,
//         experiences: prev.experiences.map((exp) =>
//           exp.id === experienceId ? { ...exp, [field]: value } : exp
//         ),
//       }));
//     } else {
//       setCvData((prev) => ({
//         ...prev,
//         [field]: value,
//       }));
//     }
//   };

//   const handleSave = () => {
//     setIsEditing(false);
//     console.log('CV sauvegardé:', cvData);
//   };

//   const handleCancel = () => {
//     setIsEditing(false);
//   };

//   const addExperience = () => {
//     const newId =
//       cvData.experiences.length > 0 ? Math.max(...cvData.experiences.map((exp) => exp.id)) + 1 : 1;

//     setCvData((prev) => ({
//       ...prev,
//       experiences: [
//         ...prev.experiences,
//         {
//           id: newId,
//           period: 'Join 2024 - Today',
//           company: 'Company Name | 123 Anywhere, Any city ...',
//           projectType: 'Type of project | 123 Anywhere...',
//           description:
//             'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
//         },
//       ],
//     }));
//   };

//   const removeExperience = (id) => {
//     if (cvData.experiences.length > 1) {
//       setCvData((prev) => ({
//         ...prev,
//         experiences: prev.experiences.filter((exp) => exp.id !== id),
//       }));
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-6">
//       {/* Header - exactement comme dans l'image */}
//       <div className="flex justify-between items-center mb-12">
//         <h1 className="text-2xl font-bold text-gray-800">online cv</h1>

//         <div className="flex space-x-8">
//           <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">
//             Home
//           </a>
//           <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">
//             About us
//           </a>
//           <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">
//             Log in
//           </a>
//           <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">
//             Sign up
//           </a>
//         </div>
//       </div>

//       {/* Main CV Section */}
//       <div className="max-w-6xl mx-auto">
//         {/* Nom et Spécialité */}
//         <div className="mb-12 text-center">
//           {isEditing ? (
//             <>
//               <input
//                 type="text"
//                 value={cvData.studentName}
//                 onChange={(e) => handleInputChange('studentName', e.target.value)}
//                 className="w-full max-w-2xl mx-auto text-4xl font-bold text-gray-800 mb-2 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-center"
//               />
//               <input
//                 type="text"
//                 value={cvData.specialty}
//                 onChange={(e) => handleInputChange('specialty', e.target.value)}
//                 className="w-full max-w-xl mx-auto text-2xl text-gray-600 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-center"
//               />
//             </>
//           ) : (
//             <>
//               <h1 className="text-4xl font-bold text-gray-800 mb-2">{cvData.studentName}</h1>
//               <p className="text-2xl text-gray-600">{cvData.specialty}</p>
//             </>
//           )}
//         </div>

//         {/* Container principal */}
//         <div className="flex flex-col lg:flex-row gap-8">
//           {/* Section About Me */}
//           <div className="lg:w-2/3">
//             {/* About Me */}
//             <div className="mb-12">
//               <h2 className="text-3xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-gray-800">
//                 ABOUT ME
//               </h2>
//               {isEditing ? (
//                 <textarea
//                   value={cvData.aboutMe}
//                   onChange={(e) => handleInputChange('aboutMe', e.target.value)}
//                   rows={5}
//                   className="w-full px-6 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y text-gray-700 leading-relaxed text-lg"
//                 />
//               ) : (
//                 <p className="text-gray-700 leading-relaxed text-lg">{cvData.aboutMe}</p>
//               )}
//             </div>

//             {/* Experience */}
//             <div className="mb-8">
//               <div className="flex justify-between items-center mb-8">
//                 <h2 className="text-3xl font-bold text-gray-800 pb-2 border-b-2 border-gray-800">
//                   EXPERIENCE
//                 </h2>
//                 {isEditing && (
//                   <button
//                     onClick={addExperience}
//                     className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
//                   >
//                     <FiPlus /> Add
//                   </button>
//                 )}
//               </div>

//               <div className="space-y-12">
//                 {cvData.experiences.map((exp, index) => (
//                   <div key={exp.id} className="relative">
//                     {/* Timeline circle */}
//                     <div className="absolute -left-10 top-0 w-8 h-8 rounded-full bg-gray-800 border-4 border-white"></div>

//                     {/* Line between circles */}
//                     {index < cvData.experiences.length - 1 && (
//                       <div className="absolute -left-6 top-8 bottom-0 w-0.5 bg-gray-300"></div>
//                     )}

//                     <div className="ml-8">
//                       {isEditing && (
//                         <button
//                           onClick={() => removeExperience(exp.id)}
//                           className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-colors"
//                           disabled={cvData.experiences.length <= 1}
//                         >
//                           <FiX size={16} />
//                         </button>
//                       )}

//                       {/* Period */}
//                       {isEditing ? (
//                         <input
//                           type="text"
//                           value={exp.period}
//                           onChange={(e) => handleInputChange('period', e.target.value, exp.id)}
//                           className="text-xl font-bold text-gray-800 mb-3 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         />
//                       ) : (
//                         <h3 className="text-xl font-bold text-gray-800 mb-3">{exp.period}</h3>
//                       )}

//                       {/* Company */}
//                       {isEditing ? (
//                         <input
//                           type="text"
//                           value={exp.company}
//                           onChange={(e) => handleInputChange('company', e.target.value, exp.id)}
//                           className="w-full text-lg text-gray-600 mb-2 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         />
//                       ) : (
//                         <p className="text-lg text-gray-600 mb-2">{exp.company}</p>
//                       )}

//                       {/* Project Type */}
//                       {isEditing ? (
//                         <input
//                           type="text"
//                           value={exp.projectType}
//                           onChange={(e) => handleInputChange('projectType', e.target.value, exp.id)}
//                           className="w-full text-gray-500 mb-4 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         />
//                       ) : (
//                         <p className="text-gray-500 mb-4">{exp.projectType}</p>
//                       )}

//                       {/* Description */}
//                       {isEditing ? (
//                         <textarea
//                           value={exp.description}
//                           onChange={(e) => handleInputChange('description', e.target.value, exp.id)}
//                           rows={3}
//                           className="w-full text-gray-700 leading-relaxed px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
//                         />
//                       ) : (
//                         <p className="text-gray-700 leading-relaxed">{exp.description}</p>
//                       )}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Sidebar pour Edit/Save buttons */}
//           <div className="lg:w-1/3">
//             <div className="sticky top-6">
//               <div className="bg-white rounded-xl shadow-lg p-6">
//                 {!isEditing ? (
//                   <button
//                     onClick={() => setIsEditing(true)}
//                     className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors text-lg font-medium"
//                   >
//                     <FiEdit2 /> Edit CV
//                   </button>
//                 ) : (
//                   <div className="space-y-4">
//                     <div className="flex gap-4">
//                       <button
//                         onClick={handleCancel}
//                         className="flex-1 flex items-center justify-center gap-2 bg-gray-300 text-gray-700 px-4 py-3 rounded-lg hover:bg-gray-400 transition-colors font-medium"
//                       >
//                         <FiX /> Cancel
//                       </button>
//                       <button
//                         onClick={handleSave}
//                         className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
//                       >
//                         <FiSave /> Save changes
//                       </button>
//                     </div>

//                     {/* Additional Information */}
//                     <div className="mt-8 pt-6 border-t border-gray-200">
//                       <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
//                       <button
//                         onClick={addExperience}
//                         className="w-full flex items-center justify-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors mb-3"
//                       >
//                         <FiPlus /> Add New Experience
//                       </button>
//                       <p className="text-sm text-gray-500 text-center">
//                         Click on any text to edit it directly
//                       </p>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Bottom buttons (for mobile/tablet) */}
//         {isEditing && (
//           <div className="lg:hidden flex justify-center gap-4 pt-8 mt-8 border-t border-gray-200">
//             <button
//               onClick={handleCancel}
//               className="px-8 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors font-medium"
//             >
//               Cancel
//             </button>
//             <button
//               onClick={handleSave}
//               className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
//             >
//               Save changes
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default StudentCV;
