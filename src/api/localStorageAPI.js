export async function getStudentProfile() {
  const saved = localStorage.getItem('studentProfile') || localStorage.getItem('user');
  if (!saved) return null;
  try {
    return JSON.parse(saved);
  } catch (error) {
    console.error('Error parsing student profile:', error);
    return null;
  }
}

export async function getApplications(studentId) {
  const saved = localStorage.getItem('applications') || '[]';
  try {
    const allApps = JSON.parse(saved);
    return allApps.filter((app) => Number(app.studentId) === Number(studentId));
  } catch (error) {
    console.error('Error parsing applications:', error);
    return [];
  }
}

export async function getOffers() {
  const saved = localStorage.getItem('offers') || '[]';
  try {
    return JSON.parse(saved);
  } catch (error) {
    console.error('Error parsing offers:', error);
    return [];
  }
}

export async function getCompanies() {
  const saved = localStorage.getItem('companies') || localStorage.getItem('companyProfile') || '[]';
  try {
    return typeof saved === 'string' ? JSON.parse(saved) : saved;
  } catch (error) {
    console.error('Error parsing companies:', error);
    return [];
  }
}

export async function saveApplication(application) {
  const saved = localStorage.getItem('applications') || '[]';
  let allApps = [];
  try {
    allApps = JSON.parse(saved);
  } catch (error) {
    console.error('Error parsing applications on save:', error);
  }

  allApps.push(application);
  localStorage.setItem('applications', JSON.stringify(allApps));
  return application;
}
