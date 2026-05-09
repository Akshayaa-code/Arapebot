import { 
  Bell, ArrowLeft, Video, Mic, Send, Home, MessageSquare, ClipboardCheck, 
  User, Plus, Smile, Meh, Frown, Brain, Moon, Zap, Heart, Activity, 
  Flame, Target, Calendar, Filter, ChevronRight, Search 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useRef, useEffect } from 'react';
import { cn } from './lib/utils';

// --- Shared Components ---

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  key?: React.Key;
}

const GlassCard = ({ children, className, onClick }: GlassCardProps & { onClick?: () => void }) => (
  <motion.div 
    whileHover={onClick ? { scale: 1.01 } : { scale: 1.01 }}
    whileTap={onClick ? { scale: 0.99 } : { scale: 0.99 }}
    onClick={onClick}
    className={cn(
      "glass-card rounded-[32px] p-6 shadow-[0_20px_40px_rgba(92,107,192,0.08)]", 
      onClick && "cursor-pointer",
      className
    )}
  >
    {children}
  </motion.div>
);

const NavItem = ({ active, icon: Icon, label, onClick }: { active?: boolean; icon: any; label: string; onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={cn(
      "flex flex-col items-center justify-center transition-all duration-200 active:scale-90",
      active ? "bg-secondary-container text-primary rounded-full px-5 py-2" : "text-on-surface-variant opacity-70"
    )}
  >
    <Icon className={cn("w-6 h-6", active && "fill-current")} />
    <span className="font-label text-xs mt-1 font-semibold">{label}</span>
  </button>
);

// --- Screen Components ---

const WelcomeScreen = ({ onStart }: { onStart: () => void }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="min-h-screen flex flex-col items-center justify-center p-6 text-center"
  >
    <motion.div 
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="relative w-48 h-48 md:w-64 md:h-64 mb-8"
    >
      <div className="absolute inset-0 bg-primary-container/20 blur-3xl rounded-full animate-pulse" />
      <img 
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-BAjzP87Q5wpR_BBfdjrY_4uUDZTG1rp3M8ycC65s-K3FzFVVey6ykpkkLhZDJh2I8pyo87MxwJGgERIn4wAYdPX4ZoghkiW-Y_avZ0JJGrwSDZppFJEKwWYrjhY6UHddB19ZFsBqZ0Dz25yFFgRHYzipfsMLSTPEhAoVtGRtG-5NdEgbw50kd3GZApdMNaBWDf8ovQE7xDSkDnieOEFHSkJ8wSAVs8MHsY32BiWW4xmXppTV1Vy_iaSDnBCjamJpz2K43-Ha_1mS" 
        alt="Aarpebot Hero" 
        className="relative w-full h-full object-cover rounded-full border-4 border-white/50 shadow-2xl"
      />
    </motion.div>

    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="space-y-4 max-w-md"
    >
      <h1 className="font-headline text-4xl text-primary font-bold tracking-tight">
        Welcome to <span className="text-primary-container">Aarpebot</span>
      </h1>
      <p className="font-body text-lg text-on-surface-variant leading-relaxed">
        Your personal sanctuary for emotional regulation and mindfulness, powered by gentle AI. Let's find your inner calm together.
      </p>
      <p className="font-body text-sm text-on-secondary-container italic opacity-80">
        மன அமைதி மற்றும் மனநலத்திற்கான உங்கள் தனிப்பட்ட தளம்.
      </p>
    </motion.div>

    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.6 }}
      className="w-full max-w-sm mt-12 space-y-4"
    >
      <button 
        onClick={onStart}
        className="w-full py-5 rounded-2xl bg-gradient-to-br from-primary to-primary-container text-white font-headline text-xl shadow-xl hover:brightness-110 active:scale-95 transition-all"
      >
        Get Started
      </button>
      <div className="flex gap-2 justify-center py-4">
        <div className="w-2 h-2 rounded-full bg-primary" />
        <div className="w-2 h-2 rounded-full bg-outline-variant" />
        <div className="w-2 h-2 rounded-full bg-outline-variant" />
      </div>

      <div className="grid grid-cols-3 gap-4 mt-8">
        {[
          { icon: <Target className="w-5 h-5" />, label: "Private" },
          { icon: <Brain className="w-5 h-5" />, label: "AI Care" },
          { icon: <Heart className="w-5 h-5" />, label: "Human" },
        ].map((item, i) => (
          <div key={i} className="glass-card !p-4 flex flex-col items-center gap-2 rounded-2xl">
            <div className="text-primary opacity-80">{item.icon}</div>
            <span className="font-label text-[10px] uppercase font-bold text-on-surface-variant">{item.label}</span>
          </div>
        ))}
      </div>
    </motion.div>
  </motion.div>
);

const HomeScreen = ({ onViewHistory }: { onViewHistory: () => void; key?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-6 sm:space-y-8 pb-32"
  >
    <section className="glass-card mt-4 p-5 sm:p-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h2 className="font-headline text-2xl sm:text-3xl text-on-surface font-bold mb-2">How are you feeling, Alex?</h2>
          <p className="text-on-surface-variant text-body-md">Take a moment to center your emotions.</p>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-4 -mx-2 px-2 scrollbar-hide">
          {[
            { icon: <Smile />, label: "Great", color: "bg-green-500" },
            { icon: <Smile />, label: "Good", color: "bg-blue-500" },
            { icon: <Meh />, label: "Okay", color: "bg-yellow-500", active: true },
            { icon: <Frown />, label: "Tired", color: "bg-orange-500" },
            { icon: <Frown />, label: "Sad", color: "bg-red-500" },
          ].map((mood, i) => (
            <button 
              key={i} 
              className={cn(
                "group flex flex-col items-center gap-2 p-3 rounded-2xl transition-all active:scale-90 min-w-[70px]",
                mood.active ? "bg-secondary-container" : "hover:bg-primary-container/10"
              )}
            >
              <div className={cn("w-14 h-14 rounded-full bg-white/50 flex items-center justify-center shadow-sm relative overflow-hidden", mood.active && "bg-white")}>
                <div className={cn("absolute inset-0 blur-md opacity-10", mood.color)} />
                <div className="text-primary relative z-10">{mood.icon}</div>
              </div>
              <span className={cn("font-label text-[10px] uppercase font-bold", mood.active ? "text-primary" : "text-on-surface-variant")}>
                {mood.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>

    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
      <GlassCard className="md:col-span-12 lg:col-span-4 flex flex-col justify-between">
        <div>
          <h3 className="font-headline text-lg text-primary font-bold mb-6">Wellness Streaks</h3>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-secondary-container flex items-center justify-center text-primary">
                <Flame className="fill-current" />
              </div>
              <div>
                <p className="font-label text-[10px] uppercase font-bold text-on-surface-variant leading-none mb-1">Check-in Streak</p>
                <p className="font-headline text-xl text-on-surface font-bold">12 Days</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-tertiary-fixed flex items-center justify-center text-tertiary">
                <Zap className="fill-current" />
              </div>
              <div>
                <p className="font-label text-[10px] uppercase font-bold text-on-surface-variant leading-none mb-1">Meditation</p>
                <p className="font-headline text-xl text-on-surface font-bold">5 Days</p>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-8 pt-6 border-t border-white/30 text-on-surface-variant italic font-body text-sm">
          "Consistency is the key to clarity."
        </p>
      </GlassCard>

      <GlassCard className="md:col-span-12 lg:col-span-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h3 className="font-headline text-lg text-primary font-bold">Recent Assessments</h3>
          <button 
            onClick={onViewHistory}
            className="font-label text-[10px] text-primary border border-primary/20 px-4 py-2 rounded-full hover:bg-primary/5 uppercase font-bold tracking-wider active:scale-95 transition-all"
          >
            View History
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: "Anxiety Score", value: "Mild", progress: 35, color: "bg-secondary-container", last: "3 days ago" },
            { label: "Mindfulness", value: "High", progress: 82, color: "bg-tertiary-fixed", last: "Yesterday" }
          ].map((item, i) => (
            <div key={i} className="p-5 sm:p-6 rounded-[24px] bg-white/40 border border-white/20">
              <div className="flex justify-between items-start mb-4">
                <span className="font-label text-[10px] uppercase font-bold text-on-secondary-container bg-secondary-container/50 px-3 py-1 rounded-full">{item.label}</span>
                <span className="font-headline text-lg text-primary font-bold">{item.value}</span>
              </div>
              <div className="h-3 w-full bg-white/50 rounded-full overflow-hidden">
                <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: `${item.progress}%` }}
                   className={cn("h-full rounded-full", item.color)} 
                />
              </div>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-on-surface-variant opacity-70">Last taken: {item.last}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>

    <section>
      <h2 className="font-headline text-xl text-primary font-bold mb-6 px-2">Quick Start</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard className="group relative overflow-hidden text-left p-8">
          <div className="relative z-10 flex items-center justify-between">
            <div className="max-w-[70%]">
              <h3 className="font-headline text-xl text-primary font-bold mb-2">Breathing Exercise</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">4-7-8 Technique to reduce stress instantly.</p>
              <div className="mt-6 flex items-center gap-2 text-primary group-hover:gap-4 transition-all">
                <span className="font-label text-[10px] uppercase font-bold">Start Now</span>
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </div>
            </div>
            <div className="w-20 h-20 rounded-full bg-primary-container/10 flex items-center justify-center">
              <Activity className="w-10 h-10 text-primary animate-pulse" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="group relative overflow-hidden text-left p-8">
          <div className="relative z-10 flex items-center justify-between">
            <div className="max-w-[70%]">
              <h3 className="font-headline text-xl text-primary font-bold mb-2">Chat with Aarpebot</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">Your empathetic companion for mental health support.</p>
              <div className="mt-6 flex items-center gap-2 text-primary group-hover:gap-4 transition-all">
                <span className="font-label text-[10px] uppercase font-bold">Open Chat</span>
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </div>
            </div>
            <div className="w-20 h-20 rounded-full bg-secondary-container/30 flex items-center justify-center">
              <MessageSquare className="w-10 h-10 text-primary fill-current opacity-20" />
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  </motion.div>
);

const HistoryScreen = ({ onBack }: { onBack: () => void; key?: string }) => {
  const historyData = [
    { date: "May 08, 2026", test: "Mindfulness Check", score: "High (82%)", icon: <Brain />, color: "bg-tertiary-fixed text-tertiary" },
    { date: "May 06, 2026", test: "Anxiety Screening (GAD-7)", score: "Mild (35%)", icon: <Heart />, color: "bg-secondary-container text-primary" },
    { date: "May 01, 2026", test: "Stress Level Assessment", score: "Moderate (14/20)", icon: <Zap />, color: "bg-surface-container-high text-on-surface" },
    { date: "Apr 28, 2026", test: "Sleep Quality Review", score: "Good (66%)", icon: <Moon />, color: "bg-primary-container/10 text-primary" },
    { date: "Apr 25, 2026", test: "Mindfulness Check", score: "Moderate (64%)", icon: <Brain />, color: "bg-tertiary-fixed/60 text-tertiary" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8 pb-32"
    >
      <div className="flex items-center justify-between py-2">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 -ml-2 text-primary active:scale-95 transition-transform">
            <ArrowLeft className="w-7 h-7" />
          </button>
          <h2 className="font-headline text-3xl text-on-surface font-bold">Assessment History</h2>
        </div>
        <button className="p-3 bg-white/50 rounded-2xl text-primary hover:bg-white active:scale-95 transition-all">
          <Filter className="w-5 h-5" />
        </button>
      </div>

      <div className="relative">
        <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-primary/20 -z-10" />
        <div className="space-y-6">
          {historyData.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-6 items-start"
            >
              <div className="w-12 h-12 rounded-2xl bg-white border-2 border-primary/20 flex-shrink-0 flex items-center justify-center shadow-sm">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <GlassCard className="flex-1 !p-6 flex justify-between items-center group">
                <div className="flex gap-4 items-center">
                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", item.color)}>
                    {React.cloneElement(item.icon as React.ReactElement, { className: "w-5 h-5" } as any)}
                  </div>
                  <div>
                    <h4 className="font-headline text-base text-on-surface font-bold">{item.test}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-label text-[10px] uppercase font-bold text-on-surface-variant">{item.date}</span>
                      <span className="w-1 h-1 rounded-full bg-outline-variant" />
                      <span className="font-label text-[10px] uppercase font-bold text-primary">{item.score}</span>
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-on-surface-variant group-hover:translate-x-1 transition-transform" />
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      <section className="bg-primary/5 rounded-[32px] p-8 text-center border border-primary/10">
        <h3 className="font-headline text-xl text-primary font-bold mb-2">View Insights</h3>
        <p className="text-on-surface-variant mb-6">Analyze trends in your emotional well-being over the past month.</p>
        <button className="bg-primary text-white px-8 py-3 rounded-2xl font-label text-[10px] uppercase font-bold shadow-lg shadow-primary/20 hover:brightness-110 transition-all">
          Generate Monthly Report
        </button>
      </section>
    </motion.div>
  );
};

const AssessmentScreen = ({ key }: { key?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-6 sm:space-y-10 pb-32"
  >
    <section>
      <h2 className="font-headline text-3xl sm:text-4xl text-on-surface font-bold mb-2">Assessment Center</h2>
      <p className="text-on-surface-variant text-base sm:text-lg max-w-2xl leading-relaxed">Scientifically-backed modules designed to help you understand and regulate your emotional well-being.</p>
    </section>

    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
      <GlassCard className="md:col-span-12 lg:col-span-8 !p-8 flex flex-col justify-between relative overflow-hidden h-full">
        <div>
          <div className="flex flex-col sm:flex-row justify-between items-start mb-8 gap-4">
            <div className="w-14 h-14 bg-secondary-container rounded-2xl flex items-center justify-center text-primary">
              <Brain className="w-8 h-8" />
            </div>
            <span className="bg-primary-container text-on-primary px-4 py-1.5 rounded-full font-label text-[10px] uppercase font-bold shadow-md shadow-primary/20">Last Score: 14/20</span>
          </div>
          <h3 className="font-headline text-2xl text-on-surface font-bold mb-4">Stress Test</h3>
          <p className="text-on-surface-variant max-w-lg mb-8 leading-relaxed">Comprehensive analysis of your current cortisol-response indicators and mental resilience levels using the PSS-10 methodology.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between mt-auto gap-6 sm:gap-0">
          <div className="flex items-center gap-2 text-on-surface-variant">
            <Moon className="w-4 h-4" />
            <span className="font-label text-[10px] uppercase font-bold">8-10 MINS • PSS-10 Certified</span>
          </div>
          <button className="w-full sm:w-auto bg-gradient-to-br from-primary to-secondary text-on-primary px-8 py-3.5 rounded-full font-label text-[10px] uppercase font-bold flex items-center justify-center gap-2 shadow-lg hover:brightness-110 active:scale-95 transition-all">
            START ASSESSMENT
            <ArrowLeft className="w-4 h-4 rotate-180" />
          </button>
        </div>
      </GlassCard>

      <GlassCard className="md:col-span-12 lg:col-span-4 !p-8 flex flex-col justify-between">
        <div className="mb-4 text-center lg:text-left">
          <div className="w-12 h-12 bg-tertiary-fixed rounded-xl flex items-center justify-center text-tertiary mb-8 mx-auto lg:mx-0">
            <Moon className="w-6 h-6" />
          </div>
          <h3 className="font-headline text-xl text-on-surface font-bold mb-3">Sleep Quality</h3>
          <p className="text-on-surface-variant text-sm leading-relaxed">Evaluate your circadian rhythm and deep-sleep efficiency through qualitative sleep metrics.</p>
        </div>
        <div>
          <div className="bg-surface-container-high h-2 w-full rounded-full mb-6 overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: '66%' }} className="bg-secondary h-full rounded-full" />
          </div>
          <div className="flex items-center justify-between">
            <span className="font-label text-[10px] uppercase font-bold text-on-surface-variant">5 MINS left</span>
            <Zap className="text-secondary w-6 h-6 animate-pulse" />
          </div>
        </div>
      </GlassCard>

      {[
        { title: "Anxiety Screening", icon: <Heart />, desc: "Clinical-grade GAD-7 assessment for generalized anxiety disorders.", tags: ["6 MINS", "NO RECENT DATA"] },
        { title: "Lifestyle Health", icon: <Activity />, desc: "Holistic review of nutrition, movement, and environmental stressors.", tags: ["12 MINS", "RE-TEST READY"] }
      ].map((item, i) => (
        <GlassCard key={i} className="md:col-span-12 lg:col-span-6 !p-6 flex flex-col sm:flex-row items-center gap-6 group">
          <div className="w-20 h-20 bg-secondary-container/50 rounded-2xl flex-shrink-0 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <div className="w-10 h-10 opacity-80">{item.icon}</div>
          </div>
          <div className="flex-grow text-center sm:text-left w-full">
            <div className="flex justify-between items-center mb-1">
              <h3 className="font-headline text-lg text-on-surface font-bold">{item.title}</h3>
              <ArrowLeft className="hidden sm:block w-5 h-5 text-on-surface-variant group-hover:translate-x-1 transition-transform rotate-180" />
            </div>
            <p className="text-on-surface-variant text-sm line-clamp-2 leading-relaxed mb-3">{item.desc}</p>
            <div className="flex items-center justify-center sm:justify-start gap-3">
              {item.tags.map((tag, j) => (
                <span key={j} className={cn(
                  "font-label text-[10px] uppercase font-bold px-2 py-0.5 rounded",
                  j === 0 ? "bg-primary-container/10 text-primary" : "text-on-surface-variant opacity-60"
                )}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </GlassCard>
      ))}
    </div>

    <section className="mt-12 relative overflow-hidden rounded-[40px] bg-primary text-on-primary p-12 shadow-2xl">
      <div className="relative z-10 max-w-xl text-center lg:text-left py-6 lg:py-0">
        <span className="font-label text-[10px] uppercase font-bold bg-white/20 px-4 py-1.5 rounded-full mb-6 inline-block">Personalized Path</span>
        <h3 className="font-headline text-3xl sm:text-4xl font-bold mb-4">Complete all core tests for a Clinical Baseline</h3>
        <p className="opacity-80 mb-10 text-lg leading-relaxed">Our algorithms synthesize your data across all modules to create a unique emotional sanctuary profile and recommendation engine.</p>
        <div className="flex flex-col sm:flex-row flex-wrap gap-4 items-center lg:items-start justify-center lg:justify-start">
          <button className="w-full sm:w-auto bg-white text-primary px-8 py-4 rounded-2xl font-label text-[10px] uppercase font-bold hover:bg-opacity-90 active:scale-95 transition-all shadow-xl">GENERATE REPORT</button>
          <button className="w-full sm:w-auto border border-white/30 text-white px-8 py-4 rounded-2xl font-label text-[10px] uppercase font-bold hover:bg-white/10 active:scale-95 transition-all">LEARN MORE</button>
        </div>
      </div>
      <div className="absolute -right-20 -top-20 w-80 h-80 bg-secondary rounded-full blur-[100px] opacity-40 animate-pulse pointer-events-none" />
      <div className="absolute -bottom-40 -left-20 w-[600px] h-[600px] bg-primary-container rounded-full blur-[120px] opacity-20 pointer-events-none" />
    </section>
  </motion.div>
);

const ChatScreen = ({ key }: { key?: string }) => {
  const [messages, setMessages] = useState([
    { type: 'in', text: "Hello! I'm Aarpebot, your digital companion for emotional wellness. How are you feeling in this moment? I'm here to listen and help you find your calm.", time: "09:41 AM" },
    { type: 'out', text: "I've been feeling a bit overwhelmed with work lately. It's hard to switch off in the evenings.", time: "09:42 AM" },
    { type: 'in', text: "That sounds challenging. When work bleeds into our rest time, it's natural to feel drained. Would you like to try a 2-minute grounding exercise, or should we talk through what's on your mind?", time: "09:43 AM", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBeXKD03kob8iLPmpN0shnrLf8Mr1M3dYnYlC3XDV1SH29YHU0PZDQpC7v3TIXDRqDJsc17eWS5G_RBYC-Wl2DKxyq1H-KxcUnl1lZiHP6PFWF6eHLuVrD_8OXRredm-HOdvxyirOGFzxANG0BVSIL96rBVErq4FiqkdOkqayUU_mdL3b3JPcfT195OzX7G7PbrT2K7WUAZpHcPKzfMLgbNcwaF2zKF3qc5xQR-0roA9tRSGSivZ7aeQV3xZsCnag2k53SYcTxOWHWU" }
  ]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col h-[calc(100vh-140px)]"
    >
      <div className="flex-1 overflow-y-auto w-full max-w-2xl mx-auto space-y-6 pb-44 pt-4 px-2 scroll-smooth scrollbar-hide">
        <div className="flex justify-center my-8">
          <span className="glass-card !bg-white/40 px-4 py-1.5 rounded-full font-label text-[10px] uppercase font-bold text-on-surface-variant shadow-sm border border-white/50">Today</span>
        </div>

        {messages.map((msg, i) => (
          <motion.div 
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={cn("flex flex-col gap-2 max-w-[85%]", msg.type === 'out' ? "ml-auto items-end" : "items-start")}
          >
            <div className={cn(
              "p-5 rounded-[24px] shadow-sm animate-in fade-in slide-in-from-bottom-2",
              msg.type === 'in' ? "glass-card rounded-tl-none" : "bg-primary text-on-primary rounded-tr-none shadow-xl"
            )}>
              <p className="font-body leading-relaxed text-sm sm:text-base">{msg.text}</p>
            </div>
            {msg.image && (
              <GlassCard className="!p-1 mt-2 w-full max-w-sm rounded-[24px]">
                <img src={msg.image} className="w-full h-48 object-cover rounded-[20px]" alt="Visual aid" />
              </GlassCard>
            )}
            <span className="font-label text-[9px] uppercase font-bold text-on-surface-variant opacity-60 px-1">{msg.time}</span>
          </motion.div>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 w-full z-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 pb-6 pt-2">
          <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide -mx-2 px-2">
            {["I feel stressed", "Help me sleep", "Quick breathing", "Check in later"].map((text, i) => (
              <button 
                key={i} 
                className="bg-secondary-container/80 backdrop-blur-md text-primary px-5 py-2.5 rounded-full font-body text-sm border border-white/50 shadow-sm whitespace-nowrap hover:bg-secondary-container transition-all active:scale-95"
              >
                {text}
              </button>
            ))}
          </div>
          
          <div className="bg-white/70 backdrop-blur-3xl border border-white/50 shadow-2xl rounded-3xl p-2 sm:p-3 flex items-center gap-2 sm:gap-3">
            <button className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-2xl bg-surface-container-high text-primary hover:bg-surface-container active:scale-90 transition-all">
              <Plus className="w-5 h-5 sm:w-6 h-6" />
            </button>
            <div className="flex-1 relative">
              <input 
                className="w-full h-10 sm:h-12 bg-transparent border-none rounded-2xl px-2 text-on-surface focus:outline-none focus:ring-0 placeholder:text-on-surface-variant/40" 
                placeholder="Share your thoughts..." 
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 text-primary/60 hover:text-primary">
                <Mic className="w-5 h-5" />
              </button>
            </div>
            <button className="w-12 h-10 sm:w-14 sm:h-12 flex items-center justify-center rounded-2xl bg-gradient-to-tr from-primary to-primary-container text-on-primary shadow-lg hover:brightness-110 active:scale-95 transition-all">
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// --- Profile Screen (Simplified placeholder for completeness) ---
const ProfileScreen = ({ key }: { key?: string }) => (
  <motion.div 
    initial={{ opacity: 0 }} 
    animate={{ opacity: 1 }} 
    className="py-8 text-center space-y-12 pb-32"
  >
     <div>
       <div className="relative w-32 h-32 mx-auto mb-6">
          <div className="absolute inset-0 bg-primary-container opacity-20 blur-2xl rounded-full animate-pulse" />
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNo5NXZ0kl5ZJ0V5JLGYF7Dp_e-_COW704QPHsUMVNDjXUo_2gkLYrRQh3SQg-vnqPrFojJwA350yWn_zk3zZh9FGSrXeEXHoSdRY2g1fF139a9ZKKKMiGaMzZtnfBsolQaU6_Y2sU-F11Pic1sx4elb4amSgNb9csI11qh_d7UYP5sT9PhC9g6ogC5VBs2CGnvCDkDRLv8wshn71ks5Tb-zJQDrIHiPRDjBH3xgsVIaJ9jOhesE8D-M5WzvrObsVw3Ei8B58g7q0z" className="w-full h-full object-cover rounded-full border-4 border-white shadow-xl relative z-10" alt="Avatar" />
       </div>
       <h2 className="font-headline text-3xl font-bold text-on-surface">Alex Johnson</h2>
       <p className="text-primary font-label text-[10px] uppercase font-bold tracking-widest mt-2 bg-primary/5 inline-block px-3 py-1 rounded-full">Premium Sanctuary Member</p>
     </div>

     <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto px-4">
        {[
          { label: "Check-ins", val: "153", icon: <Flame /> },
          { label: "Meditation", val: "1,240m", icon: <Zap /> },
          { label: "Assessments", val: "12", icon: <ClipboardCheck /> },
          { label: "Mood Level", val: "Good", icon: <Smile /> }
        ].map((stat, i) => (
          <GlassCard key={i} className="flex flex-col items-center gap-2 !p-5">
            <div className="text-primary opacity-60">{stat.icon}</div>
            <div className="text-2xl font-headline font-bold text-on-surface">{stat.val}</div>
            <div className="font-label text-[9px] uppercase font-bold text-on-surface-variant opacity-60">{stat.label}</div>
          </GlassCard>
        ))}
     </div>

     <div className="max-w-2xl mx-auto space-y-4 px-4 text-left">
        <h3 className="font-headline text-lg font-bold px-4 text-primary">Settings</h3>
        <div className="glass-card overflow-hidden !p-0">
          {[
            { label: "Privacy & Security", icon: <Target /> },
            { label: "Notification Preferences", icon: <Bell /> },
            { label: "Connected Devices", icon: <Activity /> },
            { label: "Language: English", icon: <Search /> },
            { label: "Help & Support", icon: <MessageSquare /> }
          ].map((item, i) => (
            <button key={i} className="w-full p-5 flex items-center justify-between border-b border-white/20 last:border-0 hover:bg-white/20 transition-all active:scale-[0.98]">
              <div className="flex items-center gap-4">
                <div className="text-primary opacity-60">{React.cloneElement(item.icon as React.ReactElement, { size: 20 } as any)}</div>
                <span className="font-body text-base font-medium">{item.label}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-on-surface-variant opacity-40" />
            </button>
          ))}
        </div>
     </div>
  </motion.div>
);

// --- Root Application Component ---

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'welcome' | 'home' | 'tests' | 'chat' | 'profile' | 'history'>('welcome');
  const [prevScreen, setPrevScreen] = useState<'welcome' | 'home' | 'tests' | 'chat' | 'profile' | 'history'>('home');

  const navigateTo = (screen: 'welcome' | 'home' | 'tests' | 'chat' | 'profile' | 'history') => {
    setPrevScreen(currentScreen);
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (currentScreen === 'welcome') {
    return <WelcomeScreen onStart={() => navigateTo('home')} />;
  }

  return (
    <div className="min-h-screen bg-transparent">
      {/* Top Bar */}
      <header className="fixed top-0 w-full z-[100] bg-white/40 backdrop-blur-2xl border-b border-white/30 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-4">
            {(currentScreen === 'chat' || currentScreen === 'history') && (
               <button onClick={() => navigateTo(prevScreen === 'welcome' ? 'home' : prevScreen)} className="p-2 -ml-2 text-primary active:scale-90 transition-transform">
                  <ArrowLeft className="w-6 h-6" />
               </button>
            )}
            <div className="flex flex-col">
              <h1 className="font-headline text-xl text-primary font-bold">
                {currentScreen === 'chat' ? 'Aarpebot' : 
                 currentScreen === 'history' ? 'History' : 
                 currentScreen === 'profile' ? 'Profile' : 
                 currentScreen === 'tests' ? 'Assessments' :
                 'Good Morning'}
              </h1>
              {currentScreen === 'chat' && (
                <div className="flex items-center gap-1.5 leading-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="font-label text-[9px] uppercase font-bold text-on-surface-variant">Online</span>
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
             {currentScreen === 'chat' && (
               <button className="hidden sm:flex w-10 h-10 rounded-full bg-white/30 items-center justify-center text-primary shadow-sm hover:bg-white transition-all active:scale-90">
                 <Video className="w-5 h-5" />
               </button>
             )}
             <button className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center text-primary shadow-sm hover:bg-white transition-all active:scale-90">
               <Bell className="w-5 h-5" />
             </button>
             <button onClick={() => navigateTo('profile')} className={cn("w-10 h-10 rounded-full border-2 border-primary-container overflow-hidden active:scale-90 transition-all", currentScreen === 'profile' && "ring-2 ring-primary ring-offset-2")}>
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNo5NXZ0kl5ZJ0V5JLGYF7Dp_e-_COW704QPHsUMVNDjXUo_2gkLYrRQh3SQg-vnqPrFojJwA350yWn_zk3zZh9FGSrXeEXHoSdRY2g1fF139a9ZKKKMiGaMzZtnfBsolQaU6_Y2sU-F11Pic1sx4elb4amSgNb9csI11qh_d7UYP5sT9PhC9g6ogC5VBs2CGnvCDkDRLv8wshn71ks5Tb-zJQDrIHiPRDjBH3xgsVIaJ9jOhesE8D-M5WzvrObsVw3Ei8B58g7q0z" className="w-full h-full object-cover" alt="User" />
             </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-6 pt-28">
        <AnimatePresence mode="wait">
          {currentScreen === 'home' && <HomeScreen key="home" onViewHistory={() => navigateTo('history')} />}
          {currentScreen === 'tests' && <AssessmentScreen key="tests" />}
          {currentScreen === 'chat' && <ChatScreen key="chat" />}
          {currentScreen === 'profile' && <ProfileScreen key="profile" />}
          {currentScreen === 'history' && <HistoryScreen key="history" onBack={() => navigateTo('home')} />}
        </AnimatePresence>
      </main>

      {/* Navigation */}
      {currentScreen !== 'chat' && (
        <nav className="fixed bottom-0 left-0 w-full z-[100] pb-6 pt-2 px-6">
          <div className="max-w-2xl mx-auto bg-white/60 backdrop-blur-3xl rounded-[40px] shadow-2xl border border-white/40 p-2 flex justify-around items-center h-20">
            <NavItem onClick={() => navigateTo('home')} active={currentScreen === 'home' || currentScreen === 'history'} icon={Home} label="Home" />
            <NavItem onClick={() => navigateTo('chat')} active={currentScreen === 'chat'} icon={MessageSquare} label="Chat" />
            <NavItem onClick={() => navigateTo('tests')} active={currentScreen === 'tests'} icon={ClipboardCheck} label="Tests" />
            <NavItem onClick={() => navigateTo('profile')} active={currentScreen === 'profile'} icon={User} label="Profile" />
          </div>
        </nav>
      )}

      {/* FAB - Global Check-in */}
      {['home', 'profile', 'tests'].includes(currentScreen) && (
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed right-8 bottom-32 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary-container text-white shadow-2xl flex items-center justify-center inner-glow z-50 overflow-hidden"
        >
          <motion.div 
            animate={{ scale: [1, 1.2, 1] }} 
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute inset-0 bg-white/20 blur-xl" 
          />
          <Plus className="relative z-10 w-8 h-8" />
        </motion.button>
      )}
    </div>
  );
}
