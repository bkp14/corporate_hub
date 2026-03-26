import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Task, Application } from '../types';
import { 
  Calendar, 
  Tag, 
  User, 
  Briefcase, 
  ArrowLeft, 
  Send, 
  CheckCircle2, 
  Clock,
  AlertCircle
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { motion } from 'motion/react';

const MOCK_TASK: Task = {
  id: '1',
  title: 'Redesign Internal Dashboard',
  description: `We need a fresh look for our internal analytics dashboard. The current dashboard is cluttered and difficult to navigate. 
  
  Key requirements:
  - Modern, clean UI using Tailwind CSS
  - Responsive design for mobile and desktop
  - Interactive charts using Recharts or D3
  - Improved data visualization for key performance indicators
  
  Looking for someone with strong UI/UX skills and experience with React. This is a great opportunity to showcase your design skills and impact the daily workflow of our operations team.`,
  requiredSkills: ['React', 'Tailwind CSS', 'UI/UX Design', 'Data Visualization'],
  postedBy: 'manager1',
  postedByName: 'Sarah Johnson',
  status: 'open',
  createdAt: Date.now() - 1000 * 60 * 60 * 24 * 2,
  category: 'Design',
  reward: '$500 Bonus'
};

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isApplied, setIsApplied] = useState(false);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsApplied(true);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors font-bold text-sm uppercase tracking-widest"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Tasks
      </button>

      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-wider">
                {MOCK_TASK.category}
              </span>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider">
                {MOCK_TASK.status}
              </span>
            </div>
            <h1 className="text-4xl font-black tracking-tight text-indigo-950 leading-tight">
              {MOCK_TASK.title}
            </h1>
            <div className="flex items-center gap-6 text-slate-500 text-sm font-medium">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Posted {formatDistanceToNow(MOCK_TASK.createdAt)} ago
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Est. 2 weeks
              </div>
            </div>
          </div>

          <div className="prose prose-slate max-w-none">
            <h3 className="text-xl font-bold text-indigo-950 mb-4">Project Overview</h3>
            <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
              {MOCK_TASK.description}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-indigo-950">Required Skills</h3>
            <div className="flex flex-wrap gap-3">
              {MOCK_TASK.requiredSkills.map((skill, i) => (
                <div key={i} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 shadow-sm">
                  <Tag className="w-4 h-4 text-indigo-600" />
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="p-8 glass rounded-[2rem] border border-slate-100 space-y-6 shadow-sm">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-indigo-950 uppercase tracking-widest">Manager</h3>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <p className="text-base font-bold text-indigo-950">{MOCK_TASK.postedByName}</p>
                  <p className="text-xs text-slate-400 uppercase font-bold tracking-widest">Operations Dept</p>
                </div>
              </div>
            </div>

            {MOCK_TASK.reward && (
              <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100 space-y-1">
                <p className="text-[10px] text-indigo-400 uppercase font-bold tracking-widest">Reward</p>
                <p className="text-lg font-black text-indigo-700">{MOCK_TASK.reward}</p>
              </div>
            )}

            <div className="pt-6 border-t border-slate-100">
              {isApplied ? (
                <div className="text-center space-y-4">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <p className="font-bold text-indigo-950">Application Sent!</p>
                  <p className="text-xs text-slate-500">The manager has been notified of your interest.</p>
                </div>
              ) : (
                <form onSubmit={handleApply} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Why are you a good fit?</label>
                    <textarea 
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                      placeholder="Briefly describe your relevant experience..."
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm resize-none"
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {isSubmitting ? <Clock className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                    Apply for Gig
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100 flex gap-4">
            <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0" />
            <p className="text-xs text-amber-700 leading-relaxed">
              <span className="font-bold">Important:</span> This is an internal gig. Ensure you have your current manager's approval before committing significant time to this project.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
