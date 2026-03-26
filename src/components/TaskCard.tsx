import React from 'react';
import { Task } from '../types';
import { Calendar, Tag, User, MapPin, Briefcase } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={() => navigate(`/tasks/${task.id}`)}
      className="p-6 glass rounded-3xl border border-slate-100 cursor-pointer card-hover group"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-wider">
              {task.category}
            </span>
            <span className={
              `px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                task.status === 'open' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
              }`
            }>
              {task.status}
            </span>
          </div>
          <h3 className="text-xl font-bold text-indigo-950 group-hover:text-indigo-600 transition-colors">
            {task.title}
          </h3>
        </div>
        {task.reward && (
          <div className="text-right">
            <p className="text-sm font-bold text-indigo-600">{task.reward}</p>
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Reward</p>
          </div>
        )}
      </div>

      <p className="text-slate-600 text-sm line-clamp-2 mb-6 leading-relaxed">
        {task.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {task.requiredSkills.map((skill, i) => (
          <div key={i} className="flex items-center gap-1 px-2 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium">
            <Tag className="w-3 h-3" />
            {skill}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-slate-500" />
          </div>
          <div className="text-left">
            <p className="text-xs font-bold text-slate-900">{task.postedByName}</p>
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Manager</p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-slate-400 text-xs font-medium">
          <Calendar className="w-3 h-3" />
          {formatDistanceToNow(task.createdAt)} ago
        </div>
      </div>
    </motion.div>
  );
}
