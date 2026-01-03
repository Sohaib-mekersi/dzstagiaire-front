import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Plus, X } from 'lucide-react';
import SidebarStudent from '../../../components/SidebarStudent';
import HeaderStudent from '../../../components/HeaderStudent';
import coverImage from '../../../assets/profile1.png';

const defaultCVData = {
  fullName: "STUDENT'S NAME",
  specialty: 'SPECIALTY',
  email: 'example@scish.dz',
  phone: '+213-5005-0006-0003',
  location: 'Amizour, Bejaia, Algeria',
  about: 'Write something about yourself ...',
  education: [{ degree: 'Degree', school: 'University/School', year: 'StartYear-EndYear' }],
  skills: ['Add Skills'],
  languages: ['English', 'French'],
  experience: [
    {
      title: 'Experience Title',
      description: 'Description',
    },
  ],
  links: {
    portfolio: 'https://portfolio.example.com',
    github: 'https://github.com/username',
  },
  avatar: null,
};

export default function CVStudent() {
  const [data, setData] = useState(defaultCVData);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [validationErrors, setValidationErrors] = useState([]);

  useEffect(() => {
    fetchCVData();
  }, []);

  const fetchCVData = () => {
    try {
      setLoading(true);

      // Charger depuis localStorage
      const saved = localStorage.getItem('studentCV');
      const profileSaved = localStorage.getItem('studentProfile');

      let cvData = defaultCVData;

      if (saved) {
        const savedCV = JSON.parse(saved);
        cvData = { ...defaultCVData, ...savedCV };
      }

      // Fusionner avec les données du profil si disponibles
      if (profileSaved) {
        const profile = JSON.parse(profileSaved);
        cvData = {
          ...cvData,
          fullName: profile.fullName || cvData.fullName,
          specialty: profile.specialty || cvData.specialty,
          email: profile.email || cvData.email,
          phone: profile.phone || cvData.phone,
          location: profile.location || cvData.location,
          about: profile.about || cvData.about,
          avatar: profile.avatar || cvData.avatar,
        };
      }

      setData(cvData);
      setAvatarPreview(cvData.avatar);
    } catch (error) {
      console.error('Error loading CV:', error);
      setData(defaultCVData);
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatarPreview(reader.result);
      setData((prev) => ({ ...prev, avatar: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const validateData = () => {
    const errors = [];

    // Validation des champs obligatoires uniquement
    if (!data.fullName || data.fullName.trim() === '' || data.fullName === defaultCVData.fullName) {
      errors.push('Full name is required');
    }

    if (
      !data.specialty ||
      data.specialty.trim() === '' ||
      data.specialty === defaultCVData.specialty
    ) {
      errors.push('Specialty is required');
    }

    if (!data.email || data.email.trim() === '' || data.email === defaultCVData.email) {
      errors.push('Email is required');
    }

    // Les autres champs sont optionnels
    // On peut accepter les valeurs par défaut ou vides pour :
    // - phone
    // - location
    // - about
    // - education
    // - skills
    // - languages
    // - experience
    // - links

    setValidationErrors(errors);
    return errors.length === 0;
  };

  //  const handleSave = () => {
  //    if (!validateData()) {
  //      const errorMessage = `Please fill the following required fields:\n\n• ${validationErrors.join(
  //        '\n• '
  //      )}`;
  //      alert(errorMessage);
  //      return;
  //    }

  //    setSaving(true);
  //    try {
  //      // Sauvegarder le CV dans localStorage
  //      localStorage.setItem('studentCV', JSON.stringify(data));

  //      // Extraire l'éducation (université) - prendre la première entrée d'éducation comme université principale
  //      const university = data.education && data.education.length > 0 ? data.education[0].school : '';

  //      // Mettre à jour le profil avec TOUTES les données de base
  //      const profileData = {
  //        fullName: data.fullName,
  //        specialty: data.specialty,
  //        email: data.email,
  //        phone: data.phone || '',
  //        location: data.location || '',
  //        about: data.about || '',
  //        university: university, // <-- Ajouter l'université depuis l'éducation
  //        school: university, // <-- Ajouter aussi dans 'school' pour compatibilité
  //        avatar: data.avatar,
  //        // Conserver les réseaux sociaux existants s'ils existent
  //        ...(JSON.parse(localStorage.getItem('studentProfile') || '{}').socials
  //          ? { socials: JSON.parse(localStorage.getItem('studentProfile') || '{}').socials }
  //          : {}),
  //      };

  //      localStorage.setItem('studentProfile', JSON.stringify(profileData));

  //      setIsEditing(false);
  //      setValidationErrors([]);

  //      // Afficher un message de confirmation plus complet
  //      alert('CV and profile updated successfully! All your information has been saved.');
  //    } catch (error) {
  //      console.error('Error saving CV:', error);
  //      alert('Failed to save CV. Please try again.');
  //    } finally {
  //      setSaving(false);
  //    }
  //  };

  const handleSave = () => {
    if (!validateData()) {
      const errorMessage = `Please fill the following required fields:\n\n• ${validationErrors.join(
        '\n• '
      )}`;
      alert(errorMessage);
      return;
    }

    setSaving(true);
    try {
      // 1. Sauvegarder le CV dans localStorage
      localStorage.setItem('studentCV', JSON.stringify(data));

      // 2. Extraire l'éducation (université)
      const university =
        data.education && data.education.length > 0 ? data.education[0].school : '';

      // 3. Charger le profil existant
      const existingProfile = JSON.parse(localStorage.getItem('studentProfile') || '{}');

      // 4. Créer le nouveau profil étape par étape
      const newProfile = {};

      // Copier d'abord les champs existants (sauf ceux qu'on va mettre à jour)
      Object.keys(existingProfile).forEach((key) => {
        // On garde seulement les champs qu'on ne va pas mettre à jour explicitement
        const fieldsToUpdate = [
          'fullName',
          'specialty',
          'email',
          'phone',
          'location',
          'about',
          'university',
          'school',
          'avatar',
          'profilePicture',
          'education',
          'skills',
          'languages',
          'experience',
        ];

        if (!fieldsToUpdate.includes(key)) {
          newProfile[key] = existingProfile[key];
        }
      });

      // Ajouter/Mettre à jour les champs du CV
      newProfile.fullName = data.fullName;
      newProfile.specialty = data.specialty;
      newProfile.email = data.email;
      newProfile.phone = data.phone || '';
      newProfile.location = data.location || '';
      newProfile.about = data.about || '';
      newProfile.university = university;
      newProfile.school = university;
      newProfile.avatar = data.avatar;
      newProfile.profilePicture = data.avatar;
      newProfile.education = data.education;
      newProfile.skills = data.skills;
      newProfile.languages = data.languages;
      newProfile.experience = data.experience;

      // S'assurer que socials existe
      if (!newProfile.socials) {
        newProfile.socials = {
          facebook: '',
          instagram: '',
          twitter: '',
          linkedin: '',
          website: '',
        };
      }

      // 5. Sauvegarder le profil
      localStorage.setItem('studentProfile', JSON.stringify(newProfile));

      // 6. SAUVEGARDER AUSSI DANS LA LISTE DES ÉTUDIANTS (pour ApplicationCompany)
      const savedStudents = JSON.parse(localStorage.getItem('students') || '[]');
      const studentId = newProfile.id || newProfile.userId || 1;

      const studentDataForList = {
        id: studentId,
        userId: studentId,
        fullName: newProfile.fullName,
        name: newProfile.fullName,
        email: newProfile.email,
        phone: newProfile.phone,
        location: newProfile.location,
        specialty: newProfile.specialty,
        university: newProfile.university,
        year: 'Not specified', // Tu peux ajouter ce champ si tu veux
        bio: newProfile.about,
        skills: newProfile.skills || [],
        avatar: newProfile.avatar,
        cvUrl: null,
        cvData: null,
      };

      const existingStudentIndex = savedStudents.findIndex(
        (s) => s.id === studentId || s.userId === studentId
      );

      if (existingStudentIndex >= 0) {
        savedStudents[existingStudentIndex] = studentDataForList;
      } else {
        savedStudents.push(studentDataForList);
      }

      localStorage.setItem('students', JSON.stringify(savedStudents));
      localStorage.setItem('studentProfiles', JSON.stringify(savedStudents));

      // 7. Mettre à jour le state
      setIsEditing(false);
      setValidationErrors([]);
      setAvatarPreview(data.avatar);

      // 8. Afficher confirmation
      alert('✅ CV and profile successfully updated! Your photo has been saved.');
    } catch (error) {
      console.error('Error saving CV:', error);
      alert('❌ Failed to save CV. Please try again.');
    } finally {
      setSaving(false);
    }
  };
  const handleCancel = () => {
    const saved = localStorage.getItem('studentCV');
    const savedCV = saved ? JSON.parse(saved) : defaultCVData;
    setData(savedCV);
    setAvatarPreview(savedCV.avatar);
    setIsEditing(false);
    setValidationErrors([]);
  };

  const updateEducation = (index, field, value) => {
    const updated = [...data.education];
    updated[index] = { ...updated[index], [field]: value };
    setData({ ...data, education: updated });
  };

  const addEducation = () => {
    setData({
      ...data,
      education: [...data.education, { degree: '', school: '', year: '' }],
    });
  };

  const removeEducation = (index) => {
    // Permettre de supprimer même si c'est le seul
    setData({
      ...data,
      education: data.education.filter((_, i) => i !== index),
    });
  };

  const updateSkill = (index, value) => {
    const updated = [...data.skills];
    updated[index] = value;
    setData({ ...data, skills: updated });
  };

  const addSkill = () => {
    setData({ ...data, skills: [...data.skills, ''] });
  };

  const removeSkill = (index) => {
    setData({
      ...data,
      skills: data.skills.filter((_, i) => i !== index),
    });
  };

  const updateLanguage = (index, value) => {
    const updated = [...data.languages];
    updated[index] = value;
    setData({ ...data, languages: updated });
  };

  const addLanguage = () => {
    setData({ ...data, languages: [...data.languages, ''] });
  };

  const removeLanguage = (index) => {
    setData({
      ...data,
      languages: data.languages.filter((_, i) => i !== index),
    });
  };

  const updateExperience = (index, field, value) => {
    const updated = [...data.experience];
    updated[index] = { ...updated[index], [field]: value };
    setData({ ...data, experience: updated });
  };

  const addExperience = () => {
    setData({
      ...data,
      experience: [...data.experience, { title: '', description: '' }],
    });
  };

  const removeExperience = (index) => {
    setData({
      ...data,
      experience: data.experience.filter((_, i) => i !== index),
    });
  };

  const updateBasicField = (field, value) => {
    setData({ ...data, [field]: value });
  };

  const updateLink = (key, value) => {
    setData({ ...data, links: { ...data.links, [key]: value } });
  };

  // Fonction pour nettoyer les valeurs par défaut optionnelles
  const clearOptionalField = (field) => {
    if (data[field] === defaultCVData[field]) {
      setData({ ...data, [field]: '' });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="grid grid-cols-[224px_1fr]">
          <SidebarStudent />
          <div className="flex items-center justify-center">
            <HeaderStudent />
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading CV...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="grid grid-cols-[224px_1fr]">
        <SidebarStudent />

        <div>
          <HeaderStudent />

          {/* Afficher les erreurs de validation */}
          {validationErrors.length > 0 && (
            <div className="mx-10 mt-4 p-4 bg-red-50 border border-red-200 rounded">
              <h3 className="font-semibold text-red-700 mb-2">Required fields:</h3>
              <ul className="list-disc list-inside text-red-600">
                {validationErrors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Cover avec avatar modifiable */}
          <div
            className="h-48 relative bg-cover bg-center"
            style={{ backgroundImage: `url(${coverImage})` }}
          >
            {/* Avatar rond avec option de modification en mode édition */}
            <div className="absolute -bottom-34 left-10 w-28 h-28 bg-white rounded-full shadow flex items-center justify-center overflow-hidden relative">
              {avatarPreview ? (
                <img src={avatarPreview} alt="Avatar" className="object-cover w-full h-full" />
              ) : (
                <span className="font-bold text-gray-400">Avatar</span>
              )}

              {isEditing && (
                <>
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center text-white text-4xl font-bold pointer-events-none select-none opacity-0 hover:opacity-100 transition-opacity">
                    +
                  </div>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    disabled={saving}
                  />
                </>
              )}
            </div>
          </div>

          <div className="px-10 pt-20 pb-10 space-y-10">
            {/* Name & Specialty */}
            <div className="">
              {isEditing ? (
                <>
                  <input
                    value={data.fullName}
                    onChange={(e) => updateBasicField('fullName', e.target.value)}
                    className="text-2xl font-semibold border-b w-auto outline-none mb-3 block"
                    disabled={saving}
                    placeholder="Full Name *"
                  />
                  <input
                    value={data.specialty}
                    onChange={(e) => updateBasicField('specialty', e.target.value)}
                    className="text-blue-600 border-b w-auto outline-none"
                    disabled={saving}
                    placeholder="Specialty *"
                  />
                </>
              ) : (
                <>
                  <h1 className="text-2xl font-semibold">{data.fullName}</h1>
                  <p className="text-blue-600">{data.specialty}</p>
                </>
              )}
            </div>

            <div>
              {/* Contact Information */}
              <div className="space-y-6 flex justify-between mb-8">
                <div>
                  <h3 className="font-semibold mb-3">Contact Information</h3>
                  {[Mail, Phone, MapPin].map((Icon, i) => {
                    const keys = ['email', 'phone', 'location'];
                    const labels = ['Email *', 'Phone', 'Location'];
                    return (
                      <div
                        key={i}
                        className="flex gap-3 items-center mb-3 text-gray-700 text-[14px]"
                      >
                        <Icon size={18} />
                        {isEditing ? (
                          <input
                            value={data[keys[i]]}
                            onChange={(e) => updateBasicField(keys[i], e.target.value)}
                            className="border-b w-full outline-none text-gray-700 text-[14px]"
                            disabled={saving}
                            placeholder={labels[i]}
                            onFocus={() => keys[i] !== 'email' && clearOptionalField(keys[i])}
                          />
                        ) : (
                          <span>{data[keys[i]]}</span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* About Me */}
                <div className="w-[70%]">
                  <h3 className="font-semibold mb-3">About Me</h3>
                  {isEditing ? (
                    <textarea
                      value={data.about}
                      onChange={(e) => updateBasicField('about', e.target.value)}
                      className="w-full border rounded p-3 text-gray-700 text-[14px]"
                      rows={5}
                      disabled={saving}
                      placeholder="Write something about yourself (optional)"
                      onFocus={() => clearOptionalField('about')}
                    />
                  ) : (
                    <p className="text-gray-700 text-[14px] whitespace-pre-line">{data.about}</p>
                  )}
                </div>
              </div>

              {/* Education & Skills */}
              <div className="flex justify-between mb-8">
                {/* Education */}
                <div className="w-[45%]">
                  <h3 className="font-semibold mb-2">EDUCATION (Optional)</h3>
                  {data.education.map((edu, i) => (
                    <div key={i} className="mb-4">
                      {isEditing ? (
                        <div className="space-y-2">
                          <input
                            value={edu.degree}
                            onChange={(e) => updateEducation(i, 'degree', e.target.value)}
                            className="border-b w-full outline-none text-gray-700 font-semibold"
                            disabled={saving}
                            placeholder="Degree (optional)"
                          />
                          <input
                            value={edu.school}
                            onChange={(e) => updateEducation(i, 'school', e.target.value)}
                            className="border-b w-full outline-none text-gray-600"
                            disabled={saving}
                            placeholder="School (optional)"
                          />
                          <div className="flex gap-2 items-center">
                            <input
                              value={edu.year}
                              onChange={(e) => updateEducation(i, 'year', e.target.value)}
                              className="border-b flex-1 outline-none text-gray-500 text-sm"
                              disabled={saving}
                              placeholder="Year (optional)"
                            />
                            <button
                              onClick={() => removeEducation(i)}
                              className="cursor-pointer text-red-500 hover:text-red-700"
                              disabled={saving}
                              title="Remove education"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <p className="font-semibold text-gray-800">{edu.degree}</p>
                          <p className="text-gray-600">{edu.school}</p>
                          <p className="text-gray-500 text-sm">{edu.year}</p>
                        </>
                      )}
                    </div>
                  ))}
                  {isEditing && (
                    <button
                      onClick={addEducation}
                      className="flex items-center gap-2 text-blue-600 text-sm cursor-pointer mt-2 hover:text-blue-800"
                      disabled={saving}
                    >
                      <Plus size={16} /> Add Education (Optional)
                    </button>
                  )}
                </div>
                {/* Experience */}
                <div className="w-[45%]">
                  <h3 className="font-semibold mb-2">EXPERIENCE (Optional)</h3>
                  {data.experience.map((exp, i) => (
                    <div key={i} className="mb-4">
                      {isEditing ? (
                        <div className="space-y-2">
                          <input
                            value={exp.title}
                            onChange={(e) => updateExperience(i, 'title', e.target.value)}
                            className="border-b w-auto outline-none text-gray-700 font-semibold"
                            disabled={saving}
                            placeholder="Title (optional)"
                          />
                          <div className="flex gap-2">
                            <textarea
                              value={exp.description}
                              onChange={(e) => updateExperience(i, 'description', e.target.value)}
                              className="border flex-1 rounded p-2 outline-none text-gray-700 text-sm"
                              rows={3}
                              disabled={saving}
                              placeholder="Description (optional)"
                            />
                            <button
                              onClick={() => removeExperience(i)}
                              className="cursor-pointer text-red-500 hover:text-red-700 self-start"
                              disabled={saving}
                              title="Remove experience"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <p className="font-semibold text-gray-800">{exp.title}</p>
                          <p className="text-gray-700 text-sm mt-1">{exp.description}</p>
                        </>
                      )}
                    </div>
                  ))}
                  {isEditing && (
                    <button
                      onClick={addExperience}
                      className="flex items-center gap-2 text-blue-600 text-sm cursor-pointer mt-2 hover:text-blue-800"
                      disabled={saving}
                    >
                      <Plus size={16} /> Add Experience (Optional)
                    </button>
                  )}
                </div>
              </div>
              <div className="flex justify-between mb-8">
                {/* Skills */}
                <div className="">
                  <h3 className="font-semibold mb-2">SKILLS (Optional)</h3>
                  {data.skills.map((skill, i) => (
                    <div key={i} className="flex gap-2 mb-2">
                      {isEditing ? (
                        <div className="flex items-center gap-2">
                          <input
                            value={skill}
                            onChange={(e) => updateSkill(i, e.target.value)}
                            className="border-b outline-none text-gray-700"
                            disabled={saving}
                            placeholder="Skill (optional)"
                          />
                          <button
                            onClick={() => removeSkill(i)}
                            className="cursor-pointer text-red-500 hover:text-red-700"
                            disabled={saving}
                            title="Remove skill"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ) : (
                        <li className="list-disc text-gray-700 ml-4">{skill}</li>
                      )}
                    </div>
                  ))}
                  {isEditing && (
                    <button
                      onClick={addSkill}
                      className="flex items-center gap-2 text-blue-600 text-sm cursor-pointer mt-2 hover:text-blue-800"
                      disabled={saving}
                    >
                      <Plus size={16} /> Add Skill (Optional)
                    </button>
                  )}
                </div>
                {/* Links */}
                <div className="w-[45%]">
                  <h3 className="font-semibold mb-3">LINKS (Optional)</h3>
                  <div className="space-y-2">
                    <div className="flex gap-2 items-center">
                      <span className="font-medium min-w-[80px]">Portfolio:</span>
                      {isEditing ? (
                        <input
                          value={data.links.portfolio}
                          onChange={(e) => updateLink('portfolio', e.target.value)}
                          className="border-b flex-1 outline-none text-blue-600"
                          disabled={saving}
                          placeholder="https://... (optional)"
                        />
                      ) : (
                        <a
                          href={data.links.portfolio}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          {data.links.portfolio}
                        </a>
                      )}
                    </div>
                    <div className="flex gap-2 items-center">
                      <span className="font-medium min-w-[80px]">GitHub:</span>
                      {isEditing ? (
                        <input
                          value={data.links.github}
                          onChange={(e) => updateLink('github', e.target.value)}
                          className="border-b flex-1 outline-none text-blue-600"
                          disabled={saving}
                          placeholder="https://... (optional)"
                        />
                      ) : (
                        <a
                          href={data.links.github}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          {data.links.github}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Languages & Experience */}
              <div className="flex justify-between mb-8">
                {/* Languages */}
                <div className="w-[45%]">
                  <h3 className="font-semibold mb-2">LANGUAGES (Optional)</h3>
                  {data.languages.map((language, i) => (
                    <div key={i} className="flex gap-2 mb-2 items-center">
                      {isEditing ? (
                        <>
                          <input
                            value={language}
                            onChange={(e) => updateLanguage(i, e.target.value)}
                            className="border-b flex-1 outline-none text-gray-700"
                            disabled={saving}
                            placeholder="Language (optional)"
                          />
                          <button
                            onClick={() => removeLanguage(i)}
                            className="cursor-pointer text-red-500 hover:text-red-700"
                            disabled={saving}
                            title="Remove language"
                          >
                            <X size={16} />
                          </button>
                        </>
                      ) : (
                        <li className="ml-4 list-disc text-gray-700">{language}</li>
                      )}
                    </div>
                  ))}
                  {isEditing && (
                    <button
                      onClick={addLanguage}
                      className="flex items-center gap-2 text-blue-600 text-sm cursor-pointer mt-2 hover:text-blue-800"
                      disabled={saving}
                    >
                      <Plus size={16} /> Add Language (Optional)
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-4 pt-6 border-t">
              {!isEditing ? (
                <>
                  <button
                    onClick={() => window.history.back()}
                    className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 cursor-pointer transition-colors"
                  >
                    Return
                  </button>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                  >
                    Modify CV
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={handleCancel}
                    className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 cursor-pointer transition-colors disabled:opacity-50"
                    disabled={saving}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 cursor-pointer transition-colors disabled:opacity-50 flex items-center gap-2"
                    disabled={saving}
                  >
                    {saving ? (
                      <>
                        <svg
                          className="animate-spin h-4 w-4 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Saving...
                      </>
                    ) : (
                      'Save Changes'
                    )}
                  </button>
                </>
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
// import { Mail, Phone, MapPin, Plus, X } from 'lucide-react';
// import SidebarStudent from '../../../components/SidebarStudent';
// import HeaderStudent from '../../../components/HeaderStudent';
// import coverImage from '../../../assets/profile1.png';
// import { apiFetch } from '../../../api/apiFetch'; // Import apiFetch

// const defaultCVData = {
//   fullName: "STUDENT'S NAME",
//   specialty: 'SPECIALTY',
//   email: 'example@scish.dz',
//   phone: '+213-5005-0006-0003',
//   location: 'Amizour, Bejaia, Algeria',
//   about: 'Write something about yourself ...',
//   education: [{ degree: 'Degree', school: 'University/School', year: 'StartYear-EndYear' }],
//   skills: ['Add Skills'],
//   languages: ['English', 'French'],
//   experience: [
//     {
//       title: 'Experience Title',
//       description: 'Description',
//     },
//   ],
//   links: {
//     portfolio: 'https://portfolio.example.com',
//     github: 'https://github.com/username',
//   },
//   avatar: null,
// };

// export default function CVStudent() {
//   const [data, setData] = useState(defaultCVData);
//   const [avatarPreview, setAvatarPreview] = useState(null);
//   const [isEditing, setIsEditing] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [validationErrors, setValidationErrors] = useState([]);

//   useEffect(() => {
//     fetchCVData();
//   }, []);

//   const fetchCVData = async () => {
//     try {
//       setLoading(true);

//       // Essayer d'abord le backend
//       try {
//         const backendData = await apiFetch('/student/cv');
//         if (backendData) {
//           setData({
//             ...defaultCVData,
//             ...backendData,
//             education: backendData.education || defaultCVData.education,
//             skills: backendData.skills || defaultCVData.skills,
//             languages: backendData.languages || defaultCVData.languages,
//             experience: backendData.experience || defaultCVData.experience,
//             links: backendData.links || defaultCVData.links,
//           });
//           setAvatarPreview(backendData.avatar);
//           localStorage.setItem('studentCV', JSON.stringify(backendData));
//           console.log('Loaded from backend');
//           return;
//         }
//       } catch (backendError) {
//         console.log('Backend not available, loading from localStorage:', backendError);
//       }

//       // Fallback: Charger depuis localStorage
//       const saved = localStorage.getItem('studentCV');
//       const profileSaved = localStorage.getItem('studentProfile');

//       let cvData = defaultCVData;

//       if (saved) {
//         const savedCV = JSON.parse(saved);
//         cvData = { ...defaultCVData, ...savedCV };
//       }

//       if (profileSaved) {
//         const profile = JSON.parse(profileSaved);
//         cvData = {
//           ...cvData,
//           fullName: profile.fullName || cvData.fullName,
//           specialty: profile.specialty || cvData.specialty,
//           email: profile.email || cvData.email,
//           phone: profile.phone || cvData.phone,
//           location: profile.location || cvData.location,
//           about: profile.about || cvData.about,
//           avatar: profile.avatar || cvData.avatar,
//         };
//       }

//       setData(cvData);
//       setAvatarPreview(cvData.avatar);
//     } catch (error) {
//       console.error('Error loading CV:', error);
//       setData(defaultCVData);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleAvatarChange = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const reader = new FileReader();
//     reader.onloadend = () => {
//       setAvatarPreview(reader.result);
//       setData((prev) => ({ ...prev, avatar: reader.result }));
//     };
//     reader.readAsDataURL(file);
//   };

//   const validateData = () => {
//     const errors = [];

//     if (!data.fullName || data.fullName.trim() === '' || data.fullName === defaultCVData.fullName) {
//       errors.push('Full name is required');
//     }

//     if (
//       !data.specialty ||
//       data.specialty.trim() === '' ||
//       data.specialty === defaultCVData.specialty
//     ) {
//       errors.push('Specialty is required');
//     }

//     if (!data.email || data.email.trim() === '' || data.email === defaultCVData.email) {
//       errors.push('Email is required');
//     }

//     setValidationErrors(errors);
//     return errors.length === 0;
//   };

//   const handleSave = async () => {
//     if (!validateData()) {
//       const errorMessage = `Please fill the following required fields:\n\n• ${validationErrors.join(
//         '\n• '
//       )}`;
//       alert(errorMessage);
//       return;
//     }

//     setSaving(true);
//     try {
//       // 1. Sauvegarder dans le backend
//       try {
//         await apiFetch('/student/cv', {
//           method: 'PUT',
//           body: data,
//         });
//         console.log('CV saved to backend');
//       } catch (backendError) {
//         console.error('Backend save failed:', backendError);
//         // Continuer avec la sauvegarde locale même si le backend échoue
//       }

//       // 2. Sauvegarder dans localStorage
//       localStorage.setItem('studentCV', JSON.stringify(data));

//       // 3. Extraire l'éducation (université)
//       const university = data.education && data.education.length > 0 ? data.education[0].school : '';

//       // 4. Charger le profil existant
//       const existingProfile = JSON.parse(localStorage.getItem('studentProfile') || '{}');

//       // 5. Créer le nouveau profil
//       const newProfile = {};

//       Object.keys(existingProfile).forEach((key) => {
//         const fieldsToUpdate = [
//           'fullName',
//           'specialty',
//           'email',
//           'phone',
//           'location',
//           'about',
//           'university',
//           'school',
//           'avatar',
//           'profilePicture',
//           'education',
//           'skills',
//           'languages',
//           'experience',
//         ];

//         if (!fieldsToUpdate.includes(key)) {
//           newProfile[key] = existingProfile[key];
//         }
//       });

//       newProfile.fullName = data.fullName;
//       newProfile.specialty = data.specialty;
//       newProfile.email = data.email;
//       newProfile.phone = data.phone || '';
//       newProfile.location = data.location || '';
//       newProfile.about = data.about || '';
//       newProfile.university = university;
//       newProfile.school = university;
//       newProfile.avatar = data.avatar;
//       newProfile.profilePicture = data.avatar;
//       newProfile.education = data.education;
//       newProfile.skills = data.skills;
//       newProfile.languages = data.languages;
//       newProfile.experience = data.experience;

//       if (!newProfile.socials) {
//         newProfile.socials = {
//           facebook: '',
//           instagram: '',
//           twitter: '',
//           linkedin: '',
//           website: '',
//         };
//       }

//       // 6. Sauvegarder le profil dans le backend
//       try {
//         await apiFetch('/student/profile', {
//           method: 'PUT',
//           body: newProfile,
//         });
//         console.log('Profile saved to backend');
//       } catch (backendError) {
//         console.error('Backend profile save failed:', backendError);
//       }

//       // 7. Sauvegarder le profil localement
//       localStorage.setItem('studentProfile', JSON.stringify(newProfile));

//       // 8. SAUVEGARDER DANS LA LISTE DES ÉTUDIANTS
//       const savedStudents = JSON.parse(localStorage.getItem('students') || '[]');
//       const studentId = newProfile.id || newProfile.userId || 1;

//       const studentDataForList = {
//         id: studentId,
//         userId: studentId,
//         fullName: newProfile.fullName,
//         name: newProfile.fullName,
//         email: newProfile.email,
//         phone: newProfile.phone,
//         location: newProfile.location,
//         specialty: newProfile.specialty,
//         university: newProfile.university,
//         year: 'Not specified',
//         bio: newProfile.about,
//         skills: newProfile.skills || [],
//         avatar: newProfile.avatar,
//         cvUrl: null,
//         cvData: null,
//       };

//       const existingStudentIndex = savedStudents.findIndex(
//         (s) => s.id === studentId || s.userId === studentId
//       );

//       if (existingStudentIndex >= 0) {
//         savedStudents[existingStudentIndex] = studentDataForList;
//       } else {
//         savedStudents.push(studentDataForList);
//       }

//       localStorage.setItem('students', JSON.stringify(savedStudents));
//       localStorage.setItem('studentProfiles', JSON.stringify(savedStudents));

//       // 9. Mettre à jour le state
//       setIsEditing(false);
//       setValidationErrors([]);
//       setAvatarPreview(data.avatar);

//       // 10. Afficher confirmation
//       alert('✅ CV and profile successfully updated!');
//     } catch (error) {
//       console.error('Error saving CV:', error);
//       alert('❌ Failed to save CV. Please try again.');
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleCancel = () => {
//     const saved = localStorage.getItem('studentCV');
//     const savedCV = saved ? JSON.parse(saved) : defaultCVData;
//     setData(savedCV);
//     setAvatarPreview(savedCV.avatar);
//     setIsEditing(false);
//     setValidationErrors([]);
//   };

//   const updateEducation = (index, field, value) => {
//     const updated = [...data.education];
//     updated[index] = { ...updated[index], [field]: value };
//     setData({ ...data, education: updated });
//   };

//   const addEducation = () => {
//     setData({
//       ...data,
//       education: [...data.education, { degree: '', school: '', year: '' }],
//     });
//   };

//   const removeEducation = (index) => {
//     setData({
//       ...data,
//       education: data.education.filter((_, i) => i !== index),
//     });
//   };

//   const updateSkill = (index, value) => {
//     const updated = [...data.skills];
//     updated[index] = value;
//     setData({ ...data, skills: updated });
//   };

//   const addSkill = () => {
//     setData({ ...data, skills: [...data.skills, ''] });
//   };

//   const removeSkill = (index) => {
//     setData({
//       ...data,
//       skills: data.skills.filter((_, i) => i !== index),
//     });
//   };

//   const updateLanguage = (index, value) => {
//     const updated = [...data.languages];
//     updated[index] = value;
//     setData({ ...data, languages: updated });
//   };

//   const addLanguage = () => {
//     setData({ ...data, languages: [...data.languages, ''] });
//   };

//   const removeLanguage = (index) => {
//     setData({
//       ...data,
//       languages: data.languages.filter((_, i) => i !== index),
//     });
//   };

//   const updateExperience = (index, field, value) => {
//     const updated = [...data.experience];
//     updated[index] = { ...updated[index], [field]: value };
//     setData({ ...data, experience: updated });
//   };

//   const addExperience = () => {
//     setData({
//       ...data,
//       experience: [...data.experience, { title: '', description: '' }],
//     });
//   };

//   const removeExperience = (index) => {
//     setData({
//       ...data,
//       experience: data.experience.filter((_, i) => i !== index),
//     });
//   };

//   const updateBasicField = (field, value) => {
//     setData({ ...data, [field]: value });
//   };

//   const updateLink = (key, value) => {
//     setData({ ...data, links: { ...data.links, [key]: value } });
//   };

//   const clearOptionalField = (field) => {
//     if (data[field] === defaultCVData[field]) {
//       setData({ ...data, [field]: '' });
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50">
//         <div className="grid grid-cols-[224px_1fr]">
//           <SidebarStudent />
//           <div className="flex items-center justify-center">
//             <HeaderStudent />
//             <div className="text-center">
//               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//               <p className="mt-4 text-gray-600">Loading CV...</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="grid grid-cols-[224px_1fr]">
//         <SidebarStudent />

//         <div>
//           <HeaderStudent />

//           {validationErrors.length > 0 && (
//             <div className="mx-10 mt-4 p-4 bg-red-50 border border-red-200 rounded">
//               <h3 className="font-semibold text-red-700 mb-2">Required fields:</h3>
//               <ul className="list-disc list-inside text-red-600">
//                 {validationErrors.map((error, index) => (
//                   <li key={index}>{error}</li>
//                 ))}
//               </ul>
//             </div>
//           )}

//           <div
//             className="h-48 relative bg-cover bg-center"
//             style={{ backgroundImage: `url(${coverImage})` }}
//           >
//             <div className="absolute -bottom-34 left-10 w-28 h-28 bg-white rounded-full shadow flex items-center justify-center overflow-hidden relative">
//               {avatarPreview ? (
//                 <img src={avatarPreview} alt="Avatar" className="object-cover w-full h-full" />
//               ) : (
//                 <span className="font-bold text-gray-400">Avatar</span>
//               )}

//               {isEditing && (
//                 <>
//                   <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center text-white text-4xl font-bold pointer-events-none select-none opacity-0 hover:opacity-100 transition-opacity">
//                     +
//                   </div>

//                   <input
//                     type="file"
//                     accept="image/*"
//                     onChange={handleAvatarChange}
//                     className="absolute inset-0 opacity-0 cursor-pointer"
//                     disabled={saving}
//                   />
//                 </>
//               )}
//             </div>
//           </div>

//           <div className="px-10 pt-20 pb-10 space-y-10">
//             <div className="">
//               {isEditing ? (
//                 <>
//                   <input
//                     value={data.fullName}
//                     onChange={(e) => updateBasicField('fullName', e.target.value)}
//                     className="text-2xl font-semibold border-b w-auto outline-none mb-3 block"
//                     disabled={saving}
//                     placeholder="Full Name *"
//                   />
//                   <input
//                     value={data.specialty}
//                     onChange={(e) => updateBasicField('specialty', e.target.value)}
//                     className="text-blue-600 border-b w-auto outline-none"
//                     disabled={saving}
//                     placeholder="Specialty *"
//                   />
//                 </>
//               ) : (
//                 <>
//                   <h1 className="text-2xl font-semibold">{data.fullName}</h1>
//                   <p className="text-blue-600">{data.specialty}</p>
//                 </>
//               )}
//             </div>

//             <div>
//               <div className="space-y-6 flex justify-between mb-8">
//                 <div>
//                   <h3 className="font-semibold mb-3">Contact Information</h3>
//                   {[Mail, Phone, MapPin].map((Icon, i) => {
//                     const keys = ['email', 'phone', 'location'];
//                     const labels = ['Email *', 'Phone', 'Location'];
//                     return (
//                       <div
//                         key={i}
//                         className="flex gap-3 items-center mb-3 text-gray-700 text-[14px]"
//                       >
//                         <Icon size={18} />
//                         {isEditing ? (
//                           <input
//                             value={data[keys[i]]}
//                             onChange={(e) => updateBasicField(keys[i], e.target.value)}
//                             className="border-b w-full outline-none text-gray-700 text-[14px]"
//                             disabled={saving}
//                             placeholder={labels[i]}
//                             onFocus={() => keys[i] !== 'email' && clearOptionalField(keys[i])}
//                           />
//                         ) : (
//                           <span>{data[keys[i]]}</span>
//                         )}
//                       </div>
//                     );
//                   })}
//                 </div>

//                 <div className="w-[70%]">
//                   <h3 className="font-semibold mb-3">About Me</h3>
//                   {isEditing ? (
//                     <textarea
//                       value={data.about}
//                       onChange={(e) => updateBasicField('about', e.target.value)}
//                       className="w-full border rounded p-3 text-gray-700 text-[14px]"
//                       rows={5}
//                       disabled={saving}
//                       placeholder="Write something about yourself (optional)"
//                       onFocus={() => clearOptionalField('about')}
//                     />
//                   ) : (
//                     <p className="text-gray-700 text-[14px] whitespace-pre-line">{data.about}</p>
//                   )}
//                 </div>
//               </div>

//               <div className="flex justify-between mb-8">
//                 <div className="w-[45%]">
//                   <h3 className="font-semibold mb-2">EDUCATION (Optional)</h3>
//                   {data.education.map((edu, i) => (
//                     <div key={i} className="mb-4">
//                       {isEditing ? (
//                         <div className="space-y-2">
//                           <input
//                             value={edu.degree}
//                             onChange={(e) => updateEducation(i, 'degree', e.target.value)}
//                             className="border-b w-full outline-none text-gray-700 font-semibold"
//                             disabled={saving}
//                             placeholder="Degree (optional)"
//                           />
//                           <input
//                             value={edu.school}
//                             onChange={(e) => updateEducation(i, 'school', e.target.value)}
//                             className="border-b w-full outline-none text-gray-600"
//                             disabled={saving}
//                             placeholder="School (optional)"
//                           />
//                           <div className="flex gap-2 items-center">
//                             <input
//                               value={edu.year}
//                               onChange={(e) => updateEducation(i, 'year', e.target.value)}
//                               className="border-b flex-1 outline-none text-gray-500 text-sm"
//                               disabled={saving}
//                               placeholder="Year (optional)"
//                             />
//                             <button
//                               onClick={() => removeEducation(i)}
//                               className="cursor-pointer text-red-500 hover:text-red-700"
//                               disabled={saving}
//                               title="Remove education"
//                             >
//                               <X size={16} />
//                             </button>
//                           </div>
//                         </div>
//                       ) : (
//                         <>
//                           <p className="font-semibold text-gray-800">{edu.degree}</p>
//                           <p className="text-gray-600">{edu.school}</p>
//                           <p className="text-gray-500 text-sm">{edu.year}</p>
//                         </>
//                       )}
//                     </div>
//                   ))}
//                   {isEditing && (
//                     <button
//                       onClick={addEducation}
//                       className="flex items-center gap-2 text-blue-600 text-sm cursor-pointer mt-2 hover:text-blue-800"
//                       disabled={saving}
//                     >
//                       <Plus size={16} /> Add Education (Optional)
//                     </button>
//                   )}
//                 </div>
//                 <div className="w-[45%]">
//                   <h3 className="font-semibold mb-2">EXPERIENCE (Optional)</h3>
//                   {data.experience.map((exp, i) => (
//                     <div key={i} className="mb-4">
//                       {isEditing ? (
//                         <div className="space-y-2">
//                           <input
//                             value={exp.title}
//                             onChange={(e) => updateExperience(i, 'title', e.target.value)}
//                             className="border-b w-auto outline-none text-gray-700 font-semibold"
//                             disabled={saving}
//                             placeholder="Title (optional)"
//                           />
//                           <div className="flex gap-2">
//                             <textarea
//                               value={exp.description}
//                               onChange={(e) => updateExperience(i, 'description', e.target.value)}
//                               className="border flex-1 rounded p-2 outline-none text-gray-700 text-sm"
//                               rows={3}
//                               disabled={saving}
//                               placeholder="Description (optional)"
//                             />
//                             <button
//                               onClick={() => removeExperience(i)}
//                               className="cursor-pointer text-red-500 hover:text-red-700 self-start"
//                               disabled={saving}
//                               title="Remove experience"
//                             >
//                               <X size={16} />
//                             </button>
//                           </div>
//                         </div>
//                       ) : (
//                         <>
//                           <p className="font-semibold text-gray-800">{exp.title}</p>
//                           <p className="text-gray-700 text-sm mt-1">{exp.description}</p>
//                         </>
//                       )}
//                     </div>
//                   ))}
//                   {isEditing && (
//                     <button
//                       onClick={addExperience}
//                       className="flex items-center gap-2 text-blue-600 text-sm cursor-pointer mt-2 hover:text-blue-800"
//                       disabled={saving}
//                     >
//                       <Plus size={16} /> Add Experience (Optional)
//                     </button>
//                   )}
//                 </div>
//               </div>
//               <div className="flex justify-between mb-8">
//                 <div className="">
//                   <h3 className="font-semibold mb-2">SKILLS (Optional)</h3>
//                   {data.skills.map((skill, i) => (
//                     <div key={i} className="flex gap-2 mb-2">
//                       {isEditing ? (
//                         <div className="flex items-center gap-2">
//                           <input
//                             value={skill}
//                             onChange={(e) => updateSkill(i, e.target.value)}
//                             className="border-b outline-none text-gray-700"
//                             disabled={saving}
//                             placeholder="Skill (optional)"
//                           />
//                           <button
//                             onClick={() => removeSkill(i)}
//                             className="cursor-pointer text-red-500 hover:text-red-700"
//                             disabled={saving}
//                             title="Remove skill"
//                           >
//                             <X size={16} />
//                           </button>
//                         </div>
//                       ) : (
//                         <li className="list-disc text-gray-700 ml-4">{skill}</li>
//                       )}
//                     </div>
//                   ))}
//                   {isEditing && (
//                     <button
//                       onClick={addSkill}
//                       className="flex items-center gap-2 text-blue-600 text-sm cursor-pointer mt-2 hover:text-blue-800"
//                       disabled={saving}
//                     >
//                       <Plus size={16} /> Add Skill (Optional)
//                     </button>
//                   )}
//                 </div>
//                 <div className="w-[45%]">
//                   <h3 className="font-semibold mb-3">LINKS (Optional)</h3>
//                   <div className="space-y-2">
//                     <div className="flex gap-2 items-center">
//                       <span className="font-medium min-w-[80px]">Portfolio:</span>
//                       {isEditing ? (
//                         <input
//                           value={data.links.portfolio}
//                           onChange={(e) => updateLink('portfolio', e.target.value)}
//                           className="border-b flex-1 outline-none text-blue-600"
//                           disabled={saving}
//                           placeholder="https://... (optional)"
//                         />
//                       ) : (
//                         <a
//                           href={data.links.portfolio}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="text-blue-600 hover:underline"
//                         >
//                           {data.links.portfolio}
//                         </a>
//                       )}
//                     </div>
//                     <div className="flex gap-2 items-center">
//                       <span className="font-medium min-w-[80px]">GitHub:</span>
//                       {isEditing ? (
//                         <input
//                           value={data.links.github}
//                           onChange={(e) => updateLink('github', e.target.value)}
//                           className="border-b flex-1 outline-none text-blue-600"
//                           disabled={saving}
//                           placeholder="https://... (optional)"
//                         />
//                       ) : (
//                         <a
//                           href={data.links.github}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="text-blue-600 hover:underline"
//                         >
//                           {data.links.github}
//                         </a>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="flex justify-between mb-8">
//                 <div className="w-[45%]">
//                   <h3 className="font-semibold mb-2">LANGUAGES (Optional)</h3>
//                   {data.languages.map((language, i) => (
//                     <div key={i} className="flex gap-2 mb-2 items-center">
//                       {isEditing ? (
//                         <>
//                           <input
//                             value={language}
//                             onChange={(e) => updateLanguage(i, e.target.value)}
//                             className="border-b flex-1 outline-none text-gray-700"
//                             disabled={saving}
//                             placeholder="Language (optional)"
//                           />
//                           <button
//                             onClick={() => removeLanguage(i)}
//                             className="cursor-pointer text-red-500 hover:text-red-700"
//                             disabled={saving}
//                             title="Remove language"
//                           >
//                             <X size={16} />
//                           </button>
//                         </>
//                       ) : (
//                         <li className="ml-4 list-disc text-gray-700">{language}</li>
//                       )}
//                     </div>
//                   ))}
//                   {isEditing && (
//                     <button
//                       onClick={addLanguage}
//                       className="flex items-center gap-2 text-blue-600 text-sm cursor-pointer mt-2 hover:text-blue-800"
//                       disabled={saving}
//                     >
//                       <Plus size={16} /> Add Language (Optional)
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>

//             <div className="flex justify-end gap-4 pt-6 border-t">
//               {!isEditing ? (
//                 <>
//                   <button
//                     onClick={() => window.history.back()}
//                     className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 cursor-pointer transition-colors"
//                   >
//                     Return
//                   </button>
//                   <button
//                     onClick={() => setIsEditing(true)}
//                     className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
//                   >
//                     Modify CV
//                   </button>
//                 </>
//               ) : (
//                 <>
//                   <button
//                     onClick={handleCancel}
//                     className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 cursor-pointer transition-colors disabled:opacity-50"
//                     disabled={saving}
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     onClick={handleSave}
//                     className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 cursor-pointer transition-colors disabled:opacity-50 flex items-center gap-2"
//                     disabled={saving}
//                   >
//                     {saving ? (
//                       <>
//                         <svg
//                           className="animate-spin h-4 w-4 text-white"
//                           xmlns="http://www.w3.org/2000/svg"
//                           fill="none"
//                           viewBox="0 0 24 24"
//                         >
//                           <circle
//                             className="opacity-25"
//                             cx="12"
//                             cy="12"
//                             r="10"
//                             stroke="currentColor"
//                             strokeWidth="4"
//                           ></circle>
//                           <path
//                             className="opacity-75"
//                             fill="currentColor"
//                             d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                           ></path>
//                         </svg>
//                         Saving...
//                       </>
//                     ) : (
//                       'Save Changes'
//                     )}
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
