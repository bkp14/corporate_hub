import { Task, UserProfile } from "../types";

const API_BASE = "/api";

function getHeaders() {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export const api = {
  auth: {
    async login(credentials: any) {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(credentials),
      });
      if (!res.ok) throw new Error("Login failed");
      const data = await res.json();
      localStorage.setItem("token", data.token);
      return data.user;
    },
    async register(userData: any) {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(userData),
      });
      if (!res.ok) throw new Error("Registration failed");
      const data = await res.json();
      localStorage.setItem("token", data.token);
      return data.user;
    },
    logout() {
      localStorage.removeItem("token");
    }
  },
  tasks: {
    async getAll(): Promise<Task[]> {
      const res = await fetch(`${API_BASE}/tasks`);
      return res.json();
    },
    async getById(id: string): Promise<Task> {
      const res = await fetch(`${API_BASE}/tasks/${id}`);
      return res.json();
    },
    async create(taskData: any) {
      const res = await fetch(`${API_BASE}/tasks`, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(taskData),
      });
      return res.json();
    },
    async apply(taskId: string, message: string) {
      const res = await fetch(`${API_BASE}/tasks/${taskId}/apply`, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({ message }),
      });
      return res.json();
    }
  },
  profile: {
    async get(): Promise<UserProfile> {
      const res = await fetch(`${API_BASE}/profile`, {
        headers: getHeaders(),
      });
      return res.json();
    },
    async update(data: { bio: string; skills: string[] }) {
      const res = await fetch(`${API_BASE}/profile`, {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify(data),
      });
      return res.json();
    }
  }
};
