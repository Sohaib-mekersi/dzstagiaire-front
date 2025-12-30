import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Plus, X } from 'lucide-react';
import SidebarCompany from '../../../components/SidebarCompany';
import HeaderAfterSign from '../../../components/HeaderAfterSign';
import coverImage from '../../../assets/profileCompany.png';
import { companyApi } from '../../../api/apiFetch'; // Ou ../../../services/apiFetch

const defaultCompany = {
  name: 'Company name',
  email: 'example@company.com',
  phone: '+213-XXX-XXX-XXX',
  address: 'Add your address',
  about: 'Describe your company here...',
  specialties: ['Add your specialties'],
  partners: ['Add your partners'],
  logo: null,
};

export default function ProfileCompany() {
  const [company, setCompany] = useState(defaultCompany);
  const [logoPreview, setLogoPreview] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  // Charger les données depuis l'API au démarrage
  useEffect(() => {
    fetchCompanyProfile();
  }, []);

  const fetchCompanyProfile = async () => {
    try {
      setLoading(true);
      // Essayez d'abord de charger depuis l'API
      const apiData = await companyApi.getProfile();

      if (apiData) {
        setCompany(apiData);
        if (apiData.logo) {
          setLogoPreview(apiData.logo);
        }
        // Sauvegarder aussi en local
        localStorage.setItem('companyProfile', JSON.stringify(apiData));
      } else {
        // Fallback sur les données locales
        const saved = localStorage.getItem('companyProfile');
        if (saved) {
          const savedCompany = JSON.parse(saved);
          setCompany(savedCompany);
          setLogoPreview(savedCompany.logo);
        }
      }
    } catch (error) {
      console.error('Error loading profile:', error);
      // Fallback sur les données locales
      const saved = localStorage.getItem('companyProfile');
      if (saved) {
        const savedCompany = JSON.parse(saved);
        setCompany(savedCompany);
        setLogoPreview(savedCompany.logo);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
        setCompany((prev) => ({ ...prev, logo: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      // Préparez les données pour l'API
      const companyData = {
        name: company.name,
        email: company.email,
        phone: company.phone,
        address: company.address,
        about: company.about,
        specialties: company.specialties.filter((s) => s.trim() !== ''),
        partners: company.partners.filter((p) => p.trim() !== ''),
        logo: company.logo, // Envoyez le logo si vous avez géré l'upload
      };

      await companyApi.updateProfile(companyData);

      // Si succès, sauvegarde localement
      localStorage.setItem('companyProfile', JSON.stringify(company));
      setIsEditing(false);

      // Recharger les données depuis l'API pour s'assurer de la synchronisation
      await fetchCompanyProfile();

      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error saving profile:', error);
      alert(error.message || 'Failed to save profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    const saved = localStorage.getItem('companyProfile');
    const savedCompany = saved ? JSON.parse(saved) : defaultCompany;
    setCompany(savedCompany);
    setLogoPreview(savedCompany.logo);
    setIsEditing(false);
  };

  const updateList = (key, index, value) => {
    const updated = [...company[key]];
    updated[index] = value;
    setCompany({ ...company, [key]: updated });
  };

  const addItem = (key) => {
    setCompany({ ...company, [key]: [...company[key], ''] });
  };

  const removeItem = (key, index) => {
    setCompany({
      ...company,
      [key]: company[key].filter((_, i) => i !== index),
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="grid grid-cols-[224px_1fr]">
          <SidebarCompany />
          <div className="flex items-center justify-center">
            <HeaderAfterSign />
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading profile...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="grid grid-cols-[224px_1fr]">
        <SidebarCompany />

        <div>
          <HeaderAfterSign />

          {/* Cover */}
          <div
            className="h-48 relative bg-cover bg-center"
            style={{ backgroundImage: `url(${coverImage})` }}
          >
            {/* Logo rond en bas à gauche */}
            <div className="absolute -bottom-34 left-10 w-28 h-28 bg-white rounded-full shadow flex items-center justify-center overflow-hidden relative cursor-pointer">
              {logoPreview ? (
                <img src={logoPreview} alt="Company Logo" className="object-cover w-full h-full" />
              ) : (
                <span className="font-bold text-gray-400">Logo</span>
              )}

              {isEditing && (
                <>
                  <div className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-blue-600 pointer-events-none select-none">
                    +
                  </div>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    disabled={saving}
                  />
                </>
              )}
            </div>
          </div>

          <div className="px-10 pt-20 pb-10 space-y-10">
            {/* NAME */}
            {isEditing ? (
              <input
                value={company.name}
                onChange={(e) => setCompany({ ...company, name: e.target.value })}
                className="text-2xl font-semibold border-b w-auto outline-none"
                disabled={saving}
              />
            ) : (
              <h1 className="text-2xl font-semibold">{company.name}</h1>
            )}

            <div>
              <div className="space-y-6 flex justify-between">
                <div>
                  <h3 className="font-semibold mb-3">Contact us</h3>
                  {[Mail, Phone, MapPin].map((Icon, i) => {
                    const keys = ['email', 'phone', 'address'];
                    return (
                      <div
                        key={i}
                        className="flex gap-3 items-center mb-3 text-gray-700 text-[14px]"
                      >
                        <Icon size={18} />
                        {isEditing ? (
                          <input
                            value={company[keys[i]]}
                            onChange={(e) => setCompany({ ...company, [keys[i]]: e.target.value })}
                            className="border-b w-full outline-none text-gray-700 text-[14px]"
                            disabled={saving}
                          />
                        ) : (
                          <span>{company[keys[i]]}</span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="w-[60%]">
                  <h3 className="font-semibold mb-3">About us</h3>
                  {isEditing ? (
                    <textarea
                      value={company.about}
                      onChange={(e) => setCompany({ ...company, about: e.target.value })}
                      className="w-full border rounded p-3 text-gray-700 text-[14px]"
                      rows={5}
                      disabled={saving}
                    />
                  ) : (
                    <p className="text-gray-700 text-[14px] whitespace-pre-line">{company.about}</p>
                  )}
                </div>
              </div>

              <div className="flex justify-between">
                <div>
                  <h3 className="font-semibold mb-2">SPECIALTIES</h3>
                  {company.specialties.map((s, i) => (
                    <div key={i} className="flex gap-2 mb-2 text-[14px]">
                      {isEditing ? (
                        <>
                          <input
                            value={s}
                            onChange={(e) => updateList('specialties', i, e.target.value)}
                            className="border-b flex-1 outline-none text-gray-700"
                            disabled={saving}
                          />
                          <button
                            className="cursor-pointer"
                            onClick={() => removeItem('specialties', i)}
                            disabled={saving}
                          >
                            <X size={16} />
                          </button>
                        </>
                      ) : (
                        <li className="ml-4 list-disc text-gray-700">{s}</li>
                      )}
                    </div>
                  ))}
                  {isEditing && (
                    <button
                      onClick={() => addItem('specialties')}
                      className="flex items-center gap-2 text-blue-600 text-sm cursor-pointer"
                      disabled={saving}
                    >
                      <Plus size={16} /> Add specialty
                    </button>
                  )}
                </div>
                <div className="w-[60%]">
                  <h3 className="font-semibold mb-2">Our Partners</h3>
                  {company.partners.map((p, i) => (
                    <div key={i} className="flex gap-2 mb-2 text-[14px]">
                      {isEditing ? (
                        <>
                          <input
                            value={p}
                            onChange={(e) => updateList('partners', i, e.target.value)}
                            className="border-b flex-1 outline-none text-gray-700"
                            disabled={saving}
                          />
                          <button
                            className="cursor-pointer"
                            onClick={() => removeItem('partners', i)}
                            disabled={saving}
                          >
                            <X size={16} />
                          </button>
                        </>
                      ) : (
                        <li className="ml-4 list-disc text-gray-700">{p}</li>
                      )}
                    </div>
                  ))}
                  {isEditing && (
                    <button
                      onClick={() => addItem('partners')}
                      className="flex items-center gap-2 text-blue-600 text-sm cursor-pointer"
                      disabled={saving}
                    >
                      <Plus size={16} /> Add partner
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-6 border-t">
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                >
                  Edit profile
                </button>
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
                      'Save changes'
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
