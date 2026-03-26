import React, { useState, useEffect } from 'react';
import { StatsCard } from '../components/StatsCard';
import { TaskCard } from '../components/TaskCard';
import { Task, UserProfile } from '../types';
import { 
  Briefcase, 
  CheckCircle2, 
  Clock, 
  Zap, 
  ArrowUpRight, 
  Award,
  Users,
  TrendingUp,
  Loader2
} from 'lucide-react';
import { getRecommendedTasks } from '../services/ai';
import { api } from '../services/api';

export default function Dashboard({ user }: { user: UserProfile }) {
  const [recommended, setRecommended] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const tasks = await api.tasks.getAll();
        const recs = await getRecommendedTasks(user, tasks);
        setRecommended(recs);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchRecommendations();
  }, [user]);

  return (
    <div className="space-y-12">
      <section className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-black tracking-tight text-indigo-950">Welcome Back, {user.displayName.split(' ')[0]}</h1>
          <p className="text-slate-600">Here's what's happening in your skill network today.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-6 py-2 bg-white text-indigo-950 border-2 border-slate-200 rounded-xl font-bold hover:border-indigo-600 transition-all flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            View Analytics
          </button>
        </div>
      </section>

      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          label="Active Gigs" 
          value={12} 
          icon={Briefcase} 
          color="bg-indigo-100 text-indigo-600"
          trend="+2 this week"
        />
        <StatsCard 
          label="Completed" 
          value={8} 
          icon={CheckCircle2} 
          color="bg-emerald-100 text-emerald-600"
        />
        <StatsCard 
          label="Hours Saved" 
          value="120h" 
          icon={Clock} 
          color="bg-amber-100 text-amber-600"
        />
        <StatsCard 
          label="Skill Score" 
          value={92} 
          icon={Award} 
          color="bg-blue-100 text-blue-600"
          trend="Top 5%"
        />
      </section>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-indigo-950 flex items-center gap-2">
              <Zap className="w-6 h-6 text-amber-500 fill-amber-500" />
              AI Recommendations
            </h2>
            <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              View All <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {isLoading ? (
              <div className="col-span-2 flex justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
              </div>
            ) : recommended.length > 0 ? (
              recommended.map(task => (
                <TaskCard key={task.id} task={task} />
              ))
            ) : (
              <div className="col-span-2 p-12 bg-white rounded-[3rem] border border-dashed border-slate-200 text-center">
                <p className="text-slate-500 italic">No specific recommendations right now. Try adding more skills to your profile!</p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="text-2xl font-bold text-indigo-950">Recent Activity</h2>
          <div className="space-y-4">
            {[
              { type: 'application', user: 'Sarah Johnson', action: 'applied to', target: 'UI Redesign', time: '2h ago' },
              { type: 'completion', user: 'Michael Chen', action: 'completed', target: 'Data Script', time: '5h ago' },
              { type: 'post', user: 'Elena Rodriguez', action: 'posted', target: 'Market Review', time: '1d ago' }
            ].map((activity, i) => (
              <div key={i} className="p-4 bg-white rounded-2xl border border-slate-100 flex items-start gap-4 shadow-sm">
                <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-slate-500" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-slate-900">
                    <span className="font-bold">{activity.user}</span> {activity.action} <span className="font-bold text-indigo-600">{activity.target}</span>
                  </p>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-8 bg-indigo-950 rounded-[2rem] text-white space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/20 blur-3xl rounded-full" />
            <h3 className="text-xl font-bold relative z-10">Pro Tip</h3>
            <p className="text-indigo-200 text-sm leading-relaxed relative z-10">
              Managers are 3x more likely to accept applicants who have verified skill tags. 
              Ask your team lead to verify your expertise!
            </p>
            <button className="w-full py-3 bg-white text-indigo-950 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-all relative z-10">
              Get Verified
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

