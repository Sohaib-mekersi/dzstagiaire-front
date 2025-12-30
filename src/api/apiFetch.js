// api/apiFetch.js

const API_BASE_URL = 'https://ton-backend/api'; // Remplace avec ton URL réelle

// Fonction générique pour les appels API
export async function apiFetch(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

  // Configuration par défaut
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      ...(localStorage.getItem('token') && {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      }),
    },
    credentials: 'include',
  };

  // Fusionner les options
  const fetchOptions = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  };

  // Ajouter le body si présent
  if (options.body && typeof options.body === 'object' && !(options.body instanceof FormData)) {
    fetchOptions.body = JSON.stringify(options.body);
  } else if (options.body) {
    fetchOptions.body = options.body;
  }

  try {
    const response = await fetch(url, fetchOptions);

    let data = null;
    const contentType = response.headers.get('content-type');

    if (contentType && contentType.includes('application/json')) {
      try {
        data = await response.json();
      } catch {
        data = null;
      }
    } else if (contentType && contentType.includes('text/')) {
      data = await response.text();
    }

    if (!response.ok) {
      const errorMessage =
        data?.message || data?.error || `Request failed with status ${response.status}`;

      const error = new Error(errorMessage);
      error.status = response.status;
      error.data = data;

      if (response.status === 401) {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }

      throw error;
    }

    return data;
  } catch (error) {
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Network error. Please check your connection.');
    }
    throw error;
  }
}

// Fonctions pour le profil de l'entreprise
export const companyApi = {
  updateProfile: (companyData) =>
    apiFetch('/company/profile', {
      method: 'PUT',
      body: companyData,
    }),

  getProfile: () => apiFetch('/company/profile'),

  uploadLogo: (formData) => {
    const options = {
      method: 'POST',
      body: formData,
    };
    delete options.headers;
    return apiFetch('/company/logo', options);
  },
};

// Fonctions pour les offres
export const offersApi = {
  getAllOffers: () => apiFetch('/offers'),
  getOfferById: (id) => apiFetch(`/offers/${id}`),
  createOffer: (offerData) =>
    apiFetch('/offers', {
      method: 'POST',
      body: offerData,
    }),
  updateOffer: (id, offerData) =>
    apiFetch(`/offers/${id}`, {
      method: 'PUT',
      body: offerData,
    }),
  updateOfferStatus: (id, status) =>
    apiFetch(`/offers/${id}/status`, {
      method: 'PATCH',
      body: { status },
    }),
  deleteOffer: (id) =>
    apiFetch(`/offers/${id}`, {
      method: 'DELETE',
    }),
};

// Fonctions d'authentification
export const authApi = {
  login: (credentials) =>
    apiFetch('/auth/login', {
      method: 'POST',
      body: credentials,
    }),
  logout: () =>
    apiFetch('/auth/logout', {
      method: 'POST',
    }),
  getCurrentUser: () => apiFetch('/auth/me'),
};

// Export par défaut
export default {
  apiFetch,
  companyApi,
  offersApi,
  authApi,
};
