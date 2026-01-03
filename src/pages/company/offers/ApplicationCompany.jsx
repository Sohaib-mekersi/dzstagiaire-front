import { useState, useMemo, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ApplicationCompany() {
  const navigate = useNavigate();

  // État pour stocker les données
  const [company, setCompany] = useState(null);
  const [allApplications, setAllApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(() => Date.now());
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showCVModal, setShowCVModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentsData, setStudentsData] = useState([]);

  // Fonction pour chercher un étudiant (unifiée)
  const findStudent = useCallback(
    (studentId) => {
      // Chercher d'abord dans studentsData
      const studentFromState = studentsData.find(
        (s) => s.id === studentId || s.userId === studentId
      );

      if (studentFromState) return studentFromState;

      // Sinon chercher dans localStorage
      try {
        const savedStudents =
          localStorage.getItem('students') || localStorage.getItem('studentProfiles') || '[]';
        const studentsFromStorage = JSON.parse(savedStudents);

        return Array.isArray(studentsFromStorage)
          ? studentsFromStorage.find((s) => s.id === studentId || s.userId === studentId)
          : studentsFromStorage.id === studentId || studentsFromStorage.userId === studentId
          ? studentsFromStorage
          : null;
      } catch (error) {
        console.error('Error parsing student data:', error);
        return null;
      }
    },
    [studentsData]
  );

  // Charger les données initiales
  useEffect(() => {
    const loadInitialData = () => {
      // Charger l'entreprise
      const savedCompany = localStorage.getItem('company') || localStorage.getItem('user');
      if (savedCompany) {
        try {
          setCompany(JSON.parse(savedCompany));
        } catch (error) {
          console.error('Error parsing company:', error);
        }
      }

      // Charger les applications
      const savedApplications = localStorage.getItem('applications');
      if (savedApplications) {
        try {
          const apps = JSON.parse(savedApplications);
          setAllApplications(apps);
        } catch (error) {
          console.error('Error loading applications:', error);
          setAllApplications([]);
        }
      }

      // Charger les données des étudiants depuis localStorage
      const savedStudents =
        localStorage.getItem('students') || localStorage.getItem('studentProfiles');
      if (savedStudents) {
        try {
          const students = JSON.parse(savedStudents);
          setStudentsData(Array.isArray(students) ? students : [students]);
        } catch (error) {
          console.error('Error loading students:', error);
          setStudentsData([]);
        }
      }

      setIsLoading(false);
    };

    loadInitialData();
  }, []);

  // Notification discrète pour nouvelles applications
  const showNewApplicationNotification = useCallback((count) => {
    const toast = document.createElement('div');
    toast.className =
      'fixed top-4 right-4 bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg z-50 animate-fade-in-down';
    toast.innerHTML = `
      <div class="flex items-center gap-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
        </svg>
        <span class="font-medium">New application${count > 1 ? 's' : ''} received!</span>
      </div>
      <p class="text-sm mt-1">${count} new application${
      count > 1 ? 's' : ''
    } added to your list.</p>
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('animate-fade-out-up');
      setTimeout(() => {
        if (toast.parentNode) {
          document.body.removeChild(toast);
        }
      }, 300);
    }, 5000);
  }, []);

  // Mettre à jour l'heure courante toutes les minutes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  // Détecter les changements dans localStorage
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'applications') {
        try {
          const newApps = JSON.parse(e.newValue || '[]');
          if (JSON.stringify(newApps) !== JSON.stringify(allApplications)) {
            setAllApplications(newApps);
            const newCount = newApps.length;
            const oldCount = allApplications.length;
            if (newCount > oldCount) {
              const diff = newCount - oldCount;
              showNewApplicationNotification(diff);
            }
          }
        } catch (error) {
          console.error('Error parsing updated applications:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);

    const checkInterval = setInterval(() => {
      const savedApps = localStorage.getItem('applications');
      if (savedApps) {
        try {
          const currentApps = JSON.parse(savedApps);
          if (JSON.stringify(currentApps) !== JSON.stringify(allApplications)) {
            setAllApplications(currentApps);
          }
        } catch (error) {
          console.error('Error checking for updates:', error);
        }
      }
    }, 2000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(checkInterval);
    };
  }, [allApplications, showNewApplicationNotification]);

  // Filtrer les applications par entreprise
  const applications = useMemo(() => {
    if (!company || !company.id) {
      return allApplications;
    }
    return allApplications.filter((app) => app.companyId === company.id || app.companyId === 1);
  }, [allApplications, company]);

  // Fonction pour formater le temps relatif
  const formatRelativeTime = useCallback(
    (timestamp) => {
      if (!timestamp) return '';
      const time = new Date(timestamp).getTime();
      const diffMs = currentTime - time;
      const diffMin = Math.floor(diffMs / (1000 * 60));
      const diffH = Math.floor(diffMin / 60);

      if (diffMin < 1) return 'Just now';
      if (diffMin < 60) return `${diffMin} min ago`;
      if (diffH < 24) return `${diffH} h ago`;
      return new Date(timestamp).toLocaleDateString();
    },
    [currentTime]
  );

  // Fonction pour gérer le profil
  const handleSeeProfile = useCallback(
    (studentId, studentName) => {
      const student = findStudent(studentId);

      if (student) {
        setSelectedStudent({
          id: student.id || student.userId,
          name: student.fullName || student.name || studentName,
          email: student.email || 'No email provided',
          phone: student.phone || 'No phone provided',
          location: student.location || 'No location provided',
          specialty: student.specialty || 'No specialty specified',
          university: student.university || 'No university specified',
          year: student.year || 'No year specified',
          bio: student.bio || 'No biography available',
          skills: student.skills || [],
          avatar: student.avatar || null,
        });
        setShowProfileModal(true);
      } else {
        // Si l'étudiant n'est pas trouvé, afficher une version simplifiée
        setSelectedStudent({
          id: studentId,
          name: studentName,
          email: 'student@example.com',
          phone: '+213-XXX-XXX-XXX',
          location: 'Algeria',
          specialty: 'Computer Science',
          university: 'University of Algeria',
          year: 'Not specified',
          bio: 'Student profile information not available in the system.',
          skills: [],
          avatar: null,
        });
        setShowProfileModal(true);
      }
    },
    [findStudent]
  );

  // Fonction pour gérer le CV
  const handleSeeCV = useCallback(
    (studentId, studentName) => {
      const student = findStudent(studentId);

      if (student && student.cvUrl) {
        // Si le CV est une URL, ouvrir dans une nouvelle fenêtre
        window.open(student.cvUrl, '_blank');
      } else if (student && student.cvData) {
        // Si le CV est stocké comme données
        setSelectedStudent({
          id: student.id || student.userId,
          name: student.fullName || student.name || studentName,
          cvData: student.cvData,
          email: student.email || 'No email provided',
          phone: student.phone || 'No phone provided',
          specialty: student.specialty || 'No specialty specified',
          university: student.university || 'No university specified',
        });
        setShowCVModal(true);
      } else if (student) {
        // Si l'étudiant existe mais pas de CV spécifique
        setSelectedStudent({
          id: student.id || student.userId,
          name: student.fullName || student.name || studentName,
          cvData: `CV de ${student.fullName || student.name || studentName}\n\n`,
          email: student.email || 'No email provided',
          phone: student.phone || 'No phone provided',
          specialty: student.specialty || 'No specialty specified',
          university: student.university || 'No university specified',
        });
        setShowCVModal(true);
      } else {
        // Si l'étudiant n'est pas trouvé du tout
        setSelectedStudent({
          id: studentId,
          name: studentName,
          cvData: `CV de ${studentName}\n\n`,
          email: 'student@example.com',
          phone: '+213-XXX-XXX-XXX',
          specialty: 'Computer Science',
          university: 'University of Algeria',
        });
        setShowCVModal(true);
      }
    },
    [findStudent]
  );

  // Gestionnaires d'événements pour les applications
  const handleStatusChange = useCallback(
    (applicationId, newStatus) => {
      const updatedApps = allApplications.map((app) =>
        app.id === applicationId
          ? {
              ...app,
              status: newStatus,
              updatedAt: Date.now(),
            }
          : app
      );

      setAllApplications(updatedApps);
      localStorage.setItem('applications', JSON.stringify(updatedApps));

      // Trouver l'application pour créer la notification
      const application = allApplications.find((app) => app.id === applicationId);
      if (application) {
        // Créer une notification pour l'étudiant
        const notification = {
          id: Date.now(),
          studentId: application.studentId,
          applicationId: application.id,
          offerName: application.offerName || 'the offer',
          companyName: company?.name || 'Company',
          status: newStatus,
          message: `${company?.name || 'Company'} has changed the status of your candidature for ${
            application.offerName || 'the offer'
          } to "${newStatus}", check out`,
          timestamp: Date.now(),
          read: false,
          type: 'status_update',
        };

        // Ajouter la notification aux notifications de l'étudiant
        const existingNotifications = JSON.parse(
          localStorage.getItem('studentNotifications') || '[]'
        );
        const updatedNotifications = [...existingNotifications, notification];
        localStorage.setItem('studentNotifications', JSON.stringify(updatedNotifications));
      }

      // Notification pour l'entreprise
      const statusToast = document.createElement('div');
      statusToast.className =
        'fixed top-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-fade-in-down';
      statusToast.innerHTML = `
      <div class="flex items-center gap-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
        </svg>
        <span>Status updated to <strong>${newStatus}</strong></span>
      </div>
      <p class="text-sm mt-1">Student has been notified.</p>
    `;

      document.body.appendChild(statusToast);

      setTimeout(() => {
        statusToast.classList.add('animate-fade-out-up');
        setTimeout(() => {
          if (statusToast.parentNode) {
            document.body.removeChild(statusToast);
          }
        }, 300);
      }, 3000);
    },
    [allApplications, company]
  );

  const handleDelete = useCallback(
    (applicationId) => {
      if (!window.confirm('Are you sure you want to delete this application?')) return;

      const updatedApps = allApplications.filter((app) => app.id !== applicationId);
      setAllApplications(updatedApps);
      localStorage.setItem('applications', JSON.stringify(updatedApps));

      // Notification
      const deleteToast = document.createElement('div');
      deleteToast.className =
        'fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-fade-in-down';
      deleteToast.innerHTML = `
        <div class="flex items-center gap-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
          </svg>
          <span>Application deleted</span>
        </div>
      `;

      document.body.appendChild(deleteToast);

      setTimeout(() => {
        deleteToast.classList.add('animate-fade-out-up');
        setTimeout(() => {
          if (deleteToast.parentNode) {
            document.body.removeChild(deleteToast);
          }
        }, 300);
      }, 3000);
    },
    [allApplications]
  );

  // Fermer les modals
  const closeProfileModal = () => setShowProfileModal(false);
  const closeCVModal = () => setShowCVModal(false);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading applications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 -mt-18">
      {/* Styles pour les animations */}
      <style>
        {`
          @keyframes fadeInDown {
            from {
              opacity: 0;
              transform: translateY(-20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes fadeOutUp {
            from {
              opacity: 1;
              transform: translateY(0);
            }
            to {
              opacity: 0;
              transform: translateY(-20px);
            }
          }
          
          .animate-fade-in-down {
            animation: fadeInDown 0.3s ease-out;
          }
          
          .animate-fade-out-up {
            animation: fadeOutUp 0.3s ease-in;
          }
        `}
      </style>

      {/* Modal du profil étudiant */}
      {showProfileModal && selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Student Profile</h2>
                <button
                  onClick={closeProfileModal}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  {selectedStudent.avatar ? (
                    <img
                      src={selectedStudent.avatar}
                      alt={selectedStudent.name}
                      className="w-24 h-24 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-3xl text-blue-600">
                        {selectedStudent.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{selectedStudent.name}</h3>
                    <p className="text-gray-600">{selectedStudent.email}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-1">Contact Information</h4>
                    <p className="text-gray-600">Phone: {selectedStudent.phone}</p>
                    <p className="text-gray-600">Location: {selectedStudent.location}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-1">Education</h4>
                    <p className="text-gray-600">Specialty: {selectedStudent.specialty}</p>
                    <p className="text-gray-600">University: {selectedStudent.university}</p>
                    <p className="text-gray-600">Year: {selectedStudent.year}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Biography</h4>
                  <p className="text-gray-600 whitespace-pre-line">{selectedStudent.bio}</p>
                </div>

                {selectedStudent.skills && selectedStudent.skills.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-2">Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedStudent.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 pt-6 border-t flex justify-end">
                <button
                  onClick={closeProfileModal}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal du CV */}
      {showCVModal && selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">CV - {selectedStudent.name}</h2>
                <button
                  onClick={closeCVModal}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="border-2 border-gray-300 rounded-lg p-6 bg-gray-50">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedStudent.name}</h3>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-lg text-gray-800 mb-2">Contact Information</h4>
                    <p className="text-gray-700">
                      Email: {selectedStudent.email || 'student@example.com'}
                    </p>
                    <p className="text-gray-700">
                      Phone: {selectedStudent.phone || '+213-XXX-XXX-XXX'}
                    </p>
                    <p className="text-gray-700">
                      Location: {selectedStudent.location || 'Algeria'}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-lg text-gray-800 mb-2">Education</h4>
                    <p className="text-gray-700">
                      Specialty: {selectedStudent.specialty || 'Computer Science'}
                    </p>
                    <p className="text-gray-700">
                      University: {selectedStudent.university || 'University of Algeria'}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-lg text-gray-800 mb-2">Skills</h4>
                    <ul className="list-disc pl-5 text-gray-700 space-y-1">
                      <li>Programming: JavaScript, Python, Java</li>
                      <li>Web Development: React, Node.js, HTML/CSS</li>
                      <li>Databases: MySQL, MongoDB</li>
                      <li>Tools: Git, Docker, VS Code</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-lg text-gray-800 mb-2">Experience</h4>
                    <p className="text-gray-700">
                      Looking for internship opportunities to apply academic knowledge and gain
                      practical experience.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-lg text-gray-800 mb-2">Projects</h4>
                    <p className="text-gray-700">
                      Various academic projects including web applications, database systems, and
                      software development projects.
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t text-center text-gray-500 text-sm">
                  <p>Generated CV for application purposes</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t flex justify-end space-x-3">
                <button
                  onClick={() => {
                    // Télécharger le CV
                    const element = document.createElement('a');
                    const file = new Blob(
                      [
                        `CV - ${selectedStudent.name}\n\nContact Information:\nEmail: ${
                          selectedStudent.email || 'student@example.com'
                        }\nPhone: ${
                          selectedStudent.phone || '+213-XXX-XXX-XXX'
                        }\n\nEducation:\nSpecialty: ${
                          selectedStudent.specialty || 'Computer Science'
                        }\nUniversity: ${selectedStudent.university || 'University of Algeria'}`,
                      ],
                      { type: 'text/plain' }
                    );
                    element.href = URL.createObjectURL(file);
                    element.download = `CV_${selectedStudent.name.replace(/\s+/g, '_')}.txt`;
                    document.body.appendChild(element);
                    element.click();
                    document.body.removeChild(element);
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  Download CV
                </button>
                <button
                  onClick={closeCVModal}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto mt-10">
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 cursor-pointer"
          >
            ← Back
          </button>
        </div>

        <h1 className="text-2xl font-bold mb-8">Applications Management</h1>

        {/* Applications Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Student
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  CV
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Profile
                </th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {applications.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-12 text-gray-500">
                    <div className="flex flex-col items-center">
                      <svg
                        className="w-16 h-16 text-gray-300 mb-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1"
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      <p className="text-lg font-medium text-gray-400">
                        No applications received yet
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                applications.map((application) => {
                  const isNew =
                    application.appliedAt &&
                    new Date(application.appliedAt).getTime() > currentTime - 60000;

                  return (
                    <tr key={application.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <div className="text-sm font-medium text-gray-900 flex items-center">
                            {application.studentName}
                            {isNew && (
                              <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                                NEW
                              </span>
                            )}
                          </div>

                          <div className="text-xs text-gray-400 mt-1">
                            Applied: {formatRelativeTime(application.appliedAt)}
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <button
                          onClick={() =>
                            handleSeeCV(application.studentId, application.studentName)
                          }
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium px-3 py-1 border border-blue-200 rounded hover:bg-blue-50 transition-colors"
                        >
                          See CV
                        </button>
                      </td>

                      <td className="px-6 py-4 w-[50px]">
                        <div className="flex flex-col gap-2">
                          <select
                            value={application.status || 'Received'}
                            onChange={(e) => handleStatusChange(application.id, e.target.value)}
                            className="text-sm border border-gray-300 rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          >
                            <option value="Received">Received</option>
                            <option value="Under review">Under review</option>
                            <option value="Interview scheduled">Interview scheduled</option>
                            <option value="Accepted">Accepted</option>
                            <option value="Rejected">Rejected</option>
                          </select>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <button
                          onClick={() =>
                            handleSeeProfile(application.studentId, application.studentName)
                          }
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium px-3 py-1 border border-blue-200 rounded hover:bg-blue-50 transition-colors"
                        >
                          See profile
                        </button>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleDelete(application.id)}
                            className="text-red-600 hover:text-red-800 text-sm font-medium px-3 py-1 border border-red-200 rounded hover:bg-red-50 transition-colors"
                            title="Delete application"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

//api

// import { useState, useMemo, useEffect, useCallback } from 'react';
// import { useNavigate } from 'react-router-dom';

// export default function ApplicationCompany() {
//   const navigate = useNavigate();

//   // États
//   const [company, setCompany] = useState(null);
//   const [allApplications, setAllApplications] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [currentTime, setCurrentTime] = useState(() => Date.now());
//   const [showProfileModal, setShowProfileModal] = useState(false);
//   const [showCVModal, setShowCVModal] = useState(false);
//   const [selectedStudent, setSelectedStudent] = useState(null);
//   const [studentsData, setStudentsData] = useState([]);

//   // Charger données initiales depuis API
//   useEffect(() => {
//     async function fetchData() {
//       setIsLoading(true);
//       try {
//         // 1. Charger l'entreprise connectée
//         const companyRes = await fetch('/api/company/me');
//         if (!companyRes.ok) throw new Error('Failed to fetch company');
//         const companyData = await companyRes.json();
//         setCompany(companyData);

//         // 2. Charger candidatures liées à cette entreprise
//         const appsRes = await fetch(`/api/applications?companyId=${companyData.id}`);
//         if (!appsRes.ok) throw new Error('Failed to fetch applications');
//         const appsData = await appsRes.json();
//         setAllApplications(appsData);

//         // 3. Charger données étudiants
//         const studentsRes = await fetch('/api/students');
//         if (!studentsRes.ok) throw new Error('Failed to fetch students');
//         const students = await studentsRes.json();
//         setStudentsData(students);
//       } catch (error) {
//         console.error('Erreur chargement données:', error);
//       } finally {
//         setIsLoading(false);
//       }
//     }

//     fetchData();
//   }, []);

//   // Mettre à jour l'heure courante toutes les minutes (pour affichage "x min ago")
//   useEffect(() => {
//     const interval = setInterval(() => setCurrentTime(Date.now()), 60000);
//     return () => clearInterval(interval);
//   }, []);

//   // Trouver un étudiant dans la liste chargée
//   const findStudent = useCallback(
//     (studentId) => {
//       return studentsData.find((s) => s.id === studentId || s.userId === studentId) || null;
//     },
//     [studentsData]
//   );

//   // Formater temps relatif
//   const formatRelativeTime = useCallback(
//     (timestamp) => {
//       if (!timestamp) return '';
//       const time = new Date(timestamp).getTime();
//       const diffMs = currentTime - time;
//       const diffMin = Math.floor(diffMs / (1000 * 60));
//       const diffH = Math.floor(diffMin / 60);

//       if (diffMin < 1) return 'Just now';
//       if (diffMin < 60) return `${diffMin} min ago`;
//       if (diffH < 24) return `${diffH} h ago`;
//       return new Date(timestamp).toLocaleDateString();
//     },
//     [currentTime]
//   );

//   // Afficher le profil étudiant
//   const handleSeeProfile = useCallback(
//     (studentId, studentName) => {
//       const student = findStudent(studentId);

//       if (student) {
//         setSelectedStudent({
//           id: student.id || student.userId,
//           name: student.fullName || student.name || studentName,
//           email: student.email || 'No email provided',
//           phone: student.phone || 'No phone provided',
//           location: student.location || 'No location provided',
//           specialty: student.specialty || 'No specialty specified',
//           university: student.university || 'No university specified',
//           year: student.year || 'No year specified',
//           bio: student.bio || 'No biography available',
//           skills: student.skills || [],
//           avatar: student.avatar || null,
//         });
//       } else {
//         // Étudiant non trouvé
//         setSelectedStudent({
//           id: studentId,
//           name: studentName,
//           email: 'student@example.com',
//           phone: '+213-XXX-XXX-XXX',
//           location: 'Algeria',
//           specialty: 'Computer Science',
//           university: 'University of Algeria',
//           year: 'Not specified',
//           bio: 'Student profile information not available.',
//           skills: [],
//           avatar: null,
//         });
//       }
//       setShowProfileModal(true);
//     },
//     [findStudent]
//   );

//   // Voir le CV de l’étudiant
//   const handleSeeCV = useCallback(
//     (studentId, studentName) => {
//       const student = findStudent(studentId);

//       if (student && student.cvUrl) {
//         window.open(student.cvUrl, '_blank');
//       } else if (student && student.cvData) {
//         setSelectedStudent({ ...student });
//         setShowCVModal(true);
//       } else if (student) {
//         setSelectedStudent({
//           id: student.id || student.userId,
//           name: student.fullName || student.name || studentName,
//           cvData: `CV de ${student.fullName || student.name || studentName}\n\n`,
//           email: student.email || 'No email provided',
//           phone: student.phone || 'No phone provided',
//           specialty: student.specialty || 'No specialty specified',
//           university: student.university || 'No university specified',
//         });
//         setShowCVModal(true);
//       } else {
//         setSelectedStudent({
//           id: studentId,
//           name: studentName,
//           cvData: `CV de ${studentName}\n\n`,
//           email: 'student@example.com',
//           phone: '+213-XXX-XXX-XXX',
//           specialty: 'Computer Science',
//           university: 'University of Algeria',
//         });
//         setShowCVModal(true);
//       }
//     },
//     [findStudent]
//   );

//   // Changer le statut d’une candidature (API PATCH)
//   const handleStatusChange = useCallback(
//     async (applicationId, newStatus) => {
//       try {
//         const res = await fetch(`/api/applications/${applicationId}`, {
//           method: 'PATCH',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ status: newStatus }),
//         });
//         if (!res.ok) throw new Error('Failed to update status');

//         // Mise à jour locale
//         setAllApplications((apps) =>
//           apps.map((app) =>
//             app.id === applicationId
//               ? { ...app, status: newStatus, updatedAt: Date.now() }
//               : app
//           )
//         );

//         // Optionnel: envoyer notification à l’étudiant via API ou WebSocket

//         // Notification visuelle
//         const statusToast = document.createElement('div');
//         statusToast.className =
//           'fixed top-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-fade-in-down';
//         statusToast.innerHTML = `
//           <div class="flex items-center gap-2">
//             <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
//             </svg>
//             <span>Status updated to <strong>${newStatus}</strong></span>
//           </div>
//           <p class="text-sm mt-1">Student has been notified.</p>
//         `;

//         document.body.appendChild(statusToast);

//         setTimeout(() => {
//           statusToast.classList.add('animate-fade-out-up');
//           setTimeout(() => {
//             if (statusToast.parentNode) document.body.removeChild(statusToast);
//           }, 300);
//         }, 3000);
//       } catch (error) {
//         console.error('Erreur mise à jour statut:', error);
//       }
//     },
//     []
//   );

//   // Supprimer candidature (API DELETE)
//   const handleDelete = useCallback(
//     async (applicationId) => {
//       if (!window.confirm('Are you sure you want to delete this application?')) return;

//       try {
//         const res = await fetch(`/api/applications/${applicationId}`, { method: 'DELETE' });
//         if (!res.ok) throw new Error('Failed to delete application');

//         setAllApplications((apps) => apps.filter((app) => app.id !== applicationId));

//         // Notification visuelle
//         const deleteToast = document.createElement('div');
//         deleteToast.className =
//           'fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-fade-in-down';
//         deleteToast.innerHTML = `
//           <div class="flex items-center gap-2">
//             <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
//             </svg>
//             <span>Application deleted</span>
//           </div>
//         `;

//         document.body.appendChild(deleteToast);

//         setTimeout(() => {
//           deleteToast.classList.add('animate-fade-out-up');
//           setTimeout(() => {
//             if (deleteToast.parentNode) document.body.removeChild(deleteToast);
//           }, 300);
//         }, 3000);
//       } catch (error) {
//         console.error('Erreur suppression candidature:', error);
//       }
//     },
//     []
//   );

//   // Fermer modals
//   const closeProfileModal = () => setShowProfileModal(false);
//   const closeCVModal = () => setShowCVModal(false);

//   // Filtrer les candidatures selon l’entreprise
//   const applications = useMemo(() => {
//     if (!company || !company.id) return allApplications;
//     return allApplications.filter(
//       (app) => app.companyId === company.id || app.companyId === 1
//     );
//   }, [allApplications, company]);

//   // --- Rendu JSX (idem à ton code, avec modals etc.) ---

//   if (isLoading)
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading applications...</p>
//         </div>
//       </div>
//     );

//   return (
//     <div className="min-h-screen bg-gray-50 p-6 -mt-18">
//       {/* Style animations omitted for brevity */}
//       {/* Modal Profile */}
//       {showProfileModal && selectedStudent && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           {/* ... Modal profile content (comme dans ton code) */}
//           <button onClick={closeProfileModal}>Close</button>
//         </div>
//       )}

//       {/* Modal CV */}
//       {showCVModal && selectedStudent && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           {/* ... Modal CV content */}
//           <button onClick={closeCVModal}>Close</button>
//         </div>
//       )}

//       <div className="max-w-6xl mx-auto mt-10">
//         <div className="flex justify-between items-center mb-6">
//           <button onClick={() => navigate(-1)} className="text-gray-600 hover:text-gray-900">
//             ← Back
//           </button>
//         </div>

//         <h1 className="text-2xl font-bold mb-8">Applications Management</h1>

//         <div className="bg-white rounded-lg shadow overflow-hidden">
//           <table className="min-w-full divide-y divide-gray-200">
//             <thead>{/* ... en-têtes comme dans ton code */}</thead>
//             <tbody>
//               {applications.length === 0 ? (
//                 <tr>
//                   <td colSpan="5" className="text-center py-12 text-gray-500">
//                     No applications received yet
//                   </td>
//                 </tr>
//               ) : (
//                 applications.map((application) => {
//                   const isNew =
//                     application.appliedAt &&
//                     new Date(application.appliedAt).getTime() > currentTime - 60000;

//                   return (
//                     <tr key={application.id}>
//                       <td>{application.studentName} {isNew && <span>NEW</span>}</td>
//                       <td>
//                         <button onClick={() => handleSeeCV(application.studentId, application.studentName)}>
//                           See CV
//                         </button>
//                       </td>
//                       <td>
//                         <select
//                           value={application.status || 'Received'}
//                           onChange={(e) => handleStatusChange(application.id, e.target.value)}
//                         >
//                           <option value="Received">Received</option>
//                           <option value="Under review">Under review</option>
//                           <option value="Interview scheduled">Interview scheduled</option>
//                           <option value="Accepted">Accepted</option>
//                           <option value="Rejected">Rejected</option>
//                         </select>
//                       </td>
//                       <td>
//                         <button onClick={() => handleSeeProfile(application.studentId, application.studentName)}>
//                           See profile
//                         </button>
//                       </td>
//                       <td>
//                         <button onClick={() => handleDelete(application.id)}>Delete</button>
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }
