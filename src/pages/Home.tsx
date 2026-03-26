import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle, Zap, Users, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="space-y-24 py-12">
      {/* Hero Section */}
      <section className="text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold tracking-wide uppercase mb-4"
        >
          Internal Talent Marketplace
        </motion.div>
        <h1 className="text-6xl md:text-7xl font-black tracking-tight text-indigo-950 leading-tight">
          Unlock the <span className="text-indigo-600">Hidden Potential</span> <br /> of Your Workforce
        </h1>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
          SkillHub connects employees' unique talents with internal gigs and projects. 
          Stop hiring externally for skills you already have in-house.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-6 pt-4">
          <Link 
            to="/tasks" 
            className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-2 group"
          >
            Explore Gigs
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link 
            to="/profile" 
            className="px-10 py-4 bg-white text-indigo-950 border-2 border-slate-200 rounded-2xl font-bold text-lg hover:border-indigo-600 transition-all flex items-center justify-center gap-2"
          >
            Showcase Skills
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid md:grid-cols-3 gap-8">
        {[
          {
            title: "AI Matching",
            desc: "Our logic-based engine suggests the perfect tasks based on your unique skill profile.",
            icon: Zap,
            color: "bg-amber-100 text-amber-600"
          },
          {
            title: "Skill Verification",
            desc: "Build credibility through peer endorsements and manager-verified skill tags.",
            icon: ShieldCheck,
            color: "bg-emerald-100 text-emerald-600"
          },
          {
            title: "Internal Growth",
            desc: "Discover opportunities to grow outside your current role and expand your network.",
            icon: Users,
            color: "bg-blue-100 text-blue-600"
          }
        ].map((feature, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -8 }}
            className="p-8 glass rounded-3xl border border-slate-100"
          >
            <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-6`}>
              <feature.icon className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-indigo-950 mb-3">{feature.title}</h3>
            <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Stats Section */}
      <section className="bg-indigo-950 rounded-[3rem] p-12 md:p-20 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Empower your employees to do more than their job title.
            </h2>
            <p className="text-indigo-200 text-lg">
              Join 500+ companies using SkillHub to reduce external hiring costs by 40% and increase employee retention.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {[
              { label: "Active Gigs", value: "1.2k+" },
              { label: "Skills Tagged", value: "15k+" },
              { label: "Matches Made", value: "850+" },
              { label: "Cost Saved", value: "$2.4M" }
            ].map((stat, i) => (
              <div key={i} className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                <p className="text-3xl font-bold mb-1">{stat.value}</p>
                <p className="text-indigo-300 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
