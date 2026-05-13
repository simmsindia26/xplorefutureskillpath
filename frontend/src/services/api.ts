const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const getToken = () => localStorage.getItem("token");

const headers = (json = true): HeadersInit => {
  const h: HeadersInit = {};
  const token = getToken();
  if (token) h["Authorization"] = `Bearer ${token}`;
  if (json) h["Content-Type"] = "application/json";
  return h;
};

const handleRes = async (res: Response) => {
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
};

// ─── Auth ───
export const authApi = {
  login: (email: string, password: string) =>
    fetch(`${API_BASE}/auth/login`, { method: "POST", headers: headers(), body: JSON.stringify({ email, password }) }).then(handleRes),
  register: (name: string, email: string, password: string) =>
    fetch(`${API_BASE}/auth/register`, { method: "POST", headers: headers(), body: JSON.stringify({ name, email, password }) }).then(handleRes),
  getProfile: () =>
    fetch(`${API_BASE}/auth/profile`, { headers: headers() }).then(handleRes),
  updateProfile: (data: Record<string, unknown>) =>
    fetch(`${API_BASE}/auth/profile`, { method: "PUT", headers: headers(), body: JSON.stringify(data) }).then(handleRes),
};

// ─── Public data ───
export const careersApi = {
  getAll: () => fetch(`${API_BASE}/careers`, { headers: headers() }).then(handleRes),
};

export const interestsApi = {
  getAll: () => fetch(`${API_BASE}/interests`, { headers: headers() }).then(handleRes),
};

export const weaknessesApi = {
  getAll: () => fetch(`${API_BASE}/weaknesses`, { headers: headers() }).then(handleRes),
};

// ─── Roadmaps ───
export const roadmapsApi = {
  getAll: (params?: Record<string, string>) => {
    const q = params ? "?" + new URLSearchParams(params).toString() : "";
    return fetch(`${API_BASE}/roadmaps${q}`, { headers: headers() }).then(handleRes);
  },
  getOne: (id: string) =>
    fetch(`${API_BASE}/roadmaps/${id}`, { headers: headers() }).then(handleRes),
  create: (data: Record<string, unknown>) =>
    fetch(`${API_BASE}/roadmaps`, { method: "POST", headers: headers(), body: JSON.stringify(data) }).then(handleRes),
  update: (id: string, data: Record<string, unknown>) =>
    fetch(`${API_BASE}/roadmaps/${id}`, { method: "PUT", headers: headers(), body: JSON.stringify(data) }).then(handleRes),
  delete: (id: string) =>
    fetch(`${API_BASE}/roadmaps/${id}`, { method: "DELETE", headers: headers() }).then(handleRes),
};

// ─── Goals ───
export const goalsApi = {
  generate: (data: Record<string, unknown>) =>
    fetch(`${API_BASE}/goals/generate`, { method: "POST", headers: headers(), body: JSON.stringify(data) }).then(handleRes),
  getMine: () =>
    fetch(`${API_BASE}/goals/me`, { headers: headers() }).then(handleRes),
};
type ShareMilestonePayload = {
  roadmapId: string;
  milestoneId: string;
  message?: string;
};

// ─── Community ───
export const communityApi = {
  getFeed: (page = 1) =>
    fetch(`${API_BASE}/community/feed?page=${page}`, { headers: headers() }).then(handleRes),
  createPost: (data: Record<string, unknown>) =>
    fetch(`${API_BASE}/community/posts`, { method: "POST", headers: headers(), body: JSON.stringify(data) }).then(handleRes),
  toggleLike: (id: string) =>
    fetch(`${API_BASE}/community/posts/${id}/like`, { method: "PUT", headers: headers() }).then(handleRes),
  addComment: (id: string, content: string) =>
    fetch(`${API_BASE}/community/posts/${id}/comments`, { method: "POST", headers: headers(), body: JSON.stringify({ content }) }).then(handleRes),
  endorse: (data: Record<string, unknown>) =>
    fetch(`${API_BASE}/community/endorse`, { method: "POST", headers: headers(), body: JSON.stringify(data) }).then(handleRes),
  getUserProfile: (userId: string) =>
    fetch(`${API_BASE}/community/profile/${userId}`, { headers: headers() }).then(handleRes),
 shareMilestone: (data: ShareMilestonePayload) =>
    fetch(`${API_BASE}/community/shareMilestone`, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify(data),
    }).then(handleRes),
};

// ─── Progress ───
export const progressApi = {
  get: (roadmapId: string) =>
    fetch(`${API_BASE}/progress/${roadmapId}`, { headers: headers() }).then(handleRes),
  toggleMilestone: (roadmapId: string, milestoneId: string) =>
    fetch(`${API_BASE}/progress/${roadmapId}/milestone/${milestoneId}`, { method: "PUT", headers: headers() }).then(handleRes),
  uploadEvidence: (roadmapId: string, data: Record<string, unknown>) =>
    fetch(`${API_BASE}/progress/${roadmapId}/evidence`, { method: "POST", headers: headers(), body: JSON.stringify(data) }).then(handleRes),
};

// ─── Enrollments ───
export const enrollmentApi = {
  getMyEnrollments: () =>
    fetch(`${API_BASE}/enrollments`, { headers: headers() }).then(handleRes),
  checkStatus: (roadmapId: string) =>
    fetch(`${API_BASE}/enrollments/${roadmapId}/status`, { headers: headers() }).then(handleRes),
  enroll: (roadmapId: string) =>
    fetch(`${API_BASE}/enrollments/${roadmapId}`, { method: "POST", headers: headers() }).then(handleRes),
  unenroll: (roadmapId: string) =>
    fetch(`${API_BASE}/enrollments/${roadmapId}`, { method: "DELETE", headers: headers() }).then(handleRes),
};

// ─── Admin ───
export const adminApi = {
  getStats: () =>
    fetch(`${API_BASE}/admin/stats`, { headers: headers() }).then(handleRes),
  getUsers: () =>
    fetch(`${API_BASE}/admin/users`, { headers: headers() }).then(handleRes),
  updateUserRole: (id: string, role: string) =>
    fetch(`${API_BASE}/admin/users/${id}/role`, { method: "PUT", headers: headers(), body: JSON.stringify({ role }) }).then(handleRes),
  deleteUser: (id: string) =>
    fetch(`${API_BASE}/admin/users/${id}`, { method: "DELETE", headers: headers() }).then(handleRes),
  // Careers
  getCareers: () =>
    fetch(`${API_BASE}/admin/careers`, { headers: headers() }).then(handleRes),
  createCareer: (data: Record<string, unknown>) =>
    fetch(`${API_BASE}/admin/careers`, { method: "POST", headers: headers(), body: JSON.stringify(data) }).then(handleRes),
  updateCareer: (id: string, data: Record<string, unknown>) =>
    fetch(`${API_BASE}/admin/careers/${id}`, { method: "PUT", headers: headers(), body: JSON.stringify(data) }).then(handleRes),
  deleteCareer: (id: string) =>
    fetch(`${API_BASE}/admin/careers/${id}`, { method: "DELETE", headers: headers() }).then(handleRes),
  // Interests
  getInterests: () =>
    fetch(`${API_BASE}/admin/interests`, { headers: headers() }).then(handleRes),
  createInterest: (data: Record<string, unknown>) =>
    fetch(`${API_BASE}/admin/interests`, { method: "POST", headers: headers(), body: JSON.stringify(data) }).then(handleRes),
  updateInterest: (id: string, data: Record<string, unknown>) =>
    fetch(`${API_BASE}/admin/interests/${id}`, { method: "PUT", headers: headers(), body: JSON.stringify(data) }).then(handleRes),
  deleteInterest: (id: string) =>
    fetch(`${API_BASE}/admin/interests/${id}`, { method: "DELETE", headers: headers() }).then(handleRes),
  // Weaknesses
  getWeaknesses: () =>
    fetch(`${API_BASE}/admin/weaknesses`, { headers: headers() }).then(handleRes),
  createWeakness: (data: Record<string, unknown>) =>
    fetch(`${API_BASE}/admin/weaknesses`, { method: "POST", headers: headers(), body: JSON.stringify(data) }).then(handleRes),
  updateWeakness: (id: string, data: Record<string, unknown>) =>
    fetch(`${API_BASE}/admin/weaknesses/${id}`, { method: "PUT", headers: headers(), body: JSON.stringify(data) }).then(handleRes),
  deleteWeakness: (id: string) =>
    fetch(`${API_BASE}/admin/weaknesses/${id}`, { method: "DELETE", headers: headers() }).then(handleRes),
};
