import React, { useState } from 'react';
import { UserProfile } from '../types';
import { User, Mail, Briefcase, Tag, X, PlusCircle, Edit3, ShieldCheck, Award, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { api } from '../services/api';

export default function Profile({ user, onUpdate }: { user: UserProfile, onUpdate: (user: UserProfile) => void }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [editedUser, setEditedUser] = useState<UserProfile>(user);

  const handleAddSkill = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (newSkill && !editedUser.skills.includes(newSkill)) {
      setEditedUser({ ...editedUser, skills: [...editedUser.skills, newSkill] });
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setEditedUser({ ...editedUser, skills: editedUser.skills.filter(s => s !== skill) });
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await api.profile.update({ bio: editedUser.bio, skills: editedUser.skills });
      onUpdate(editedUser);
      setIsEditing(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start gap-8">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-indigo-600 rounded-3xl flex items-center justify-center shadow-xl">
            <User className="w-12 h-12 text-white" />
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl font-black tracking-tight text-indigo-950">{user.displayName}</h1>
            <div className="flex items-center gap-4 text-slate-500 font-medium">
              <div className="flex items-center gap-1">
                <Mail className="w-4 h-4" />
                {user.email}
              </div>
              <div className="flex items-center gap-1">
                <Briefcase className="w-4 h-4" />
                {user.role}
              </div>
            </div>
          </div>
        </div>
        <button 
          onClick={isEditing ? handleSave : () => setIsEditing(true)}
          disabled={isSaving}
          className="px-6 py-2 bg-white text-indigo-950 border-2 border-slate-200 rounded-xl font-bold hover:border-indigo-600 transition-all flex items-center gap-2 disabled:opacity-50"
        >
          {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Edit3 className="w-4 h-4" />}
          {isEditing ? 'Save Profile' : 'Edit Profile'}
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-12">
          <section className="space-y-4">
            <h2 className="text-sm font-bold text-indigo-950 uppercase tracking-widest">About Me</h2>
            {isEditing ? (
              <textarea 
                value={editedUser.bio}
                onChange={(e) => setEditedUser({ ...editedUser, bio: e.target.value })}
                rows={4}
                className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm resize-none"
              />
            ) : (
              <p className="text-slate-600 text-lg leading-relaxed">{user.bio || "No bio added yet."}</p>
            )}
          </section>

          <section className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-sm font-bold text-indigo-950 uppercase tracking-widest">Skills & Expertise</h2>
              {isEditing && (
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
                    placeholder="Add a skill..."
                    className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  />
                  <button 
                    onClick={() => handleAddSkill()}
                    className="p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all"
                  >
                    <PlusCircle className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-3">
              {(isEditing ? editedUser.skills : user.skills).map((skill, i) => (
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  key={i} 
                  className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-2xl text-sm font-bold border border-indigo-100"
                >
                  <Tag className="w-4 h-4" />
                  {skill}
                  {isEditing && (
                    <button onClick={() => removeSkill(skill)} className="hover:text-red-500 ml-1">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </motion.div>
              ))}
              {(!isEditing && user.skills.length === 0) && (
                <p className="text-slate-400 italic text-sm">No skills added yet.</p>
              )}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-sm font-bold text-indigo-950 uppercase tracking-widest">Completed Tasks</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { title: "React Migration", date: "Jan 2026", rating: 5 },
                { title: "API Optimization", date: "Dec 2025", rating: 4.8 }
              ].map((task, i) => (
                <div key={i} className="p-6 glass rounded-3xl border border-slate-100 flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="font-bold text-indigo-950">{task.title}</p>
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-widest">{task.date}</p>
                  </div>
                  <div className="flex items-center gap-1 text-amber-500 font-bold">
                    <Award className="w-5 h-5" />
                    {task.rating}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <div className="p-8 glass rounded-[2rem] border border-slate-100 space-y-6">
            <h2 className="text-sm font-bold text-indigo-950 uppercase tracking-widest">Verification Status</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-emerald-50 text-emerald-700 rounded-2xl border border-emerald-100">
                <ShieldCheck className="w-6 h-6" />
                <div className="text-left">
                  <p className="text-sm font-bold">Identity Verified</p>
                  <p className="text-[10px] uppercase font-bold tracking-widest opacity-70">Internal Employee</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-blue-50 text-blue-700 rounded-2xl border border-blue-100">
                <Award className="w-6 h-6" />
                <div className="text-left">
                  <p className="text-sm font-bold">Top Contributor</p>
                  <p className="text-[10px] uppercase font-bold tracking-widest opacity-70">Q1 2026</p>
                </div>
              </div>
            </div>
            <div className="pt-6 border-t border-slate-100">
              <p className="text-xs text-slate-500 leading-relaxed">
                Your profile is visible to all managers and employees within the company. 
                Keep your skills updated to get the best task recommendations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

