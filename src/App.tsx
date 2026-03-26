import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Profile from './pages/Profile';
import PostTask from './pages/PostTask';
import TaskDetail from './pages/TaskDetail';
import { api } from './services/api';

const Login = ({ onLogin }: { onLogin: (user: any) => void }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [role, setRole] = useState<'employee' | 'manager'>('employee');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      if (isRegister) {
        const user = await api.auth.register({ email, password, displayName, role });
        onLogin(user);
      } else {
        const user = await api.auth.login({ email, password });
        onLogin(user);
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto p-8 glass rounded-[3rem] shadow-xl mt-10 space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black text-indigo-950">{isRegister ? 'Join SkillHub' : 'Welcome Back'}</h2>
        <p className="text-slate-500">{isRegister ? 'Create your internal talent profile.' : 'Sign in to access the talent hub.'}</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {isRegister && (
          <>
            <input 
              type="text" 
              placeholder="Full Name" 
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />
            <select 
              value={role}
              onChange={(e) => setRole(e.target.value as any)}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option value="employee">Employee</option>
              <option value="manager">Manager</option>
            </select>
          </>
        )}
        <input 
          type="email" 
          placeholder="Company Email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          required
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          required
        />
        {error && <p className="text-red-500 text-xs font-bold">{error}</p>}
        <button type="submit" className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg">
          {isRegister ? 'Create Account' : 'Sign In'}
        </button>
      </form>

      <div className="text-center">
        <button 
          onClick={() => setIsRegister(!isRegister)}
          className="text-sm font-bold text-indigo-600 hover:underline"
        >
          {isRegister ? 'Already have an account? Sign In' : "Don't have an account? Register"}
        </button>
      </div>
    </div>
  );
};

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const profile = await api.profile.get();
          setUser(profile);
        } catch (err) {
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  const handleLogout = () => {
    api.auth.logout();
    setUser(null);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <Router>
      <Layout user={user} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login onLogin={setUser} />} />
          <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <Navigate to="/login" />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/tasks/:id" element={<TaskDetail />} />
          <Route path="/profile" element={user ? <Profile user={user} onUpdate={setUser} /> : <Navigate to="/login" />} />
          <Route path="/post-task" element={user?.role === 'manager' ? <PostTask /> : <Navigate to="/dashboard" />} />
        </Routes>
      </Layout>
    </Router>
  );
}




