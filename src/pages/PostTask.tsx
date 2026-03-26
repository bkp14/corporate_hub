import React, { useState } from 'react';
import { PlusCircle, Tag, X, Sparkles, Loader2, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { getSkillSuggestions } from '../services/ai';
import { api } from '../services/api';

export default function PostTask() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Engineering');
  const [skills, setSkills] = useState<string[]>([]);
  const [reward, setReward] = useState('');
  const [newSkill, setNewSkill] = useState('');
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleAddSkill = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (newSkill && !skills.includes(newSkill)) {
      setSkills([...skills, newSkill]);
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill));
  };

  const handleSuggestSkills = async () => {
    if (!description) return;
    setIsSuggesting(true);
    const suggested = await getSkillSuggestions(description);
    setSkills(prev => Array.from(new Set([...prev, ...suggested])));
    setIsSuggesting(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.tasks.create({
        title,
        description,
        requiredSkills: skills,
        category,
        reward
      });
      setIsSuccess(true);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto text-center py-20 space-y-6">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h2 className="text-4xl font-black text-indigo-950">Task Posted Successfully!</h2>
        <p className="text-slate-600 text-lg">Your task is now live and visible to all employees. We'll notify you when someone applies.</p>
        <div className="flex justify-center gap-4 pt-6">
          <button 
            onClick={() => setIsSuccess(false)}
            className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg"
          >
            Post Another
          </button>
          <button className="px-8 py-3 bg-white text-indigo-950 border-2 border-slate-200 rounded-2xl font-bold hover:border-indigo-600 transition-all">
            View My Tasks
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="space-y-2">
        <h1 className="text-4xl font-black tracking-tight text-indigo-950">Post a New Gig</h1>
        <p className="text-slate-600">Fill out the details below to find the perfect internal talent for your project.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-8">
          <div className="space-y-4">
            <label className="text-sm font-bold text-indigo-950 uppercase tracking-widest">Task Title</label>
            <input 
              type="text" 
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Redesign Internal Dashboard"
              className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl text-lg font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm"
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-sm font-bold text-indigo-950 uppercase tracking-widest">Description</label>
              <button 
                type="button"
                onClick={handleSuggestSkills}
                disabled={!description || isSuggesting}
                className="flex items-center gap-2 text-xs font-bold text-indigo-600 hover:text-indigo-700 disabled:opacity-50 transition-all"
              >
                {isSuggesting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                Suggest Skills with AI
              </button>
            </div>
            <textarea 
              required
              rows={6}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the task, its goals, and what you're looking for in an applicant..."
              className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <label className="text-sm font-bold text-indigo-950 uppercase tracking-widest">Category</label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm appearance-none"
              >
                {['Engineering', 'Design', 'Marketing', 'Product', 'Sales', 'Other'].map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div className="space-y-4">
              <label className="text-sm font-bold text-indigo-950 uppercase tracking-widest">Reward (Optional)</label>
              <input 
                type="text" 
                placeholder="e.g. $500 Bonus or Gift Card"
                className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm"
              />
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="p-8 glass rounded-[2rem] border border-slate-100 space-y-6">
            <div className="space-y-4">
              <label className="text-sm font-bold text-indigo-950 uppercase tracking-widest">Required Skills</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
                  placeholder="Add a skill..."
                  className="flex-1 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
                <button 
                  type="button"
                  onClick={() => handleAddSkill()}
                  className="p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all"
                >
                  <PlusCircle className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {skills.map((skill, i) => (
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    key={i} 
                    className="flex items-center gap-1 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold"
                  >
                    {skill}
                    <button type="button" onClick={() => removeSkill(skill)} className="hover:text-red-500">
                      <X className="w-3 h-3" />
                    </button>
                  </motion.div>
                ))}
                {skills.length === 0 && (
                  <p className="text-xs text-slate-400 italic">No skills added yet.</p>
                )}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : <PlusCircle className="w-6 h-6" />}
                Post Task
              </button>
              <p className="text-[10px] text-slate-400 text-center mt-4 uppercase font-bold tracking-widest leading-relaxed">
                By posting, you agree to the internal gig guidelines and company policies.
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
