import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const ModuleCard = ({ module, index, completedLessons = [] }) => {
    const lessons = module.lessons || [];
    const totalLessons = lessons.length;
    const completedCount = lessons.filter(l => completedLessons.includes(l._id)).length;
    const progressPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
    const isStarted = completedCount > 0;
    const isCompleted = progressPercent === 100;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`group relative bg-[#1A1A1A] border rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl ${
                isCompleted 
                    ? "border-[#F5C542]/30 hover:border-[#F5C542]/60 hover:shadow-[#F5C542]/5" 
                    : "border-white/10 hover:border-[#F5C542]/50 hover:shadow-[#F5C542]/10"
            }`}
        >
            <div className="aspect-video w-full overflow-hidden relative">
                <img
                    src={module.image}
                    alt={module.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] to-transparent opacity-80" />
                
                {/* Progress Bar Over Image */}
                {isStarted && (
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10">
                        <div 
                            className="h-full bg-[#F5C542] transition-all duration-1000" 
                            style={{ width: `${progressPercent}%` }}
                        />
                    </div>
                )}

                {/* Level Tag */}
                <div className="absolute top-4 left-4 bg-[#F5C542] text-black text-[10px] font-bold px-2 py-1 rounded uppercase tracking-tighter">
                    {module.level || "Beginner"}
                </div>
            </div>

            <div className="p-6 relative">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-[#F5C542] transition-colors leading-tight">
                        {module.title}
                    </h3>
                    {isCompleted && (
                         <div className="bg-[#F5C542]/20 text-[#F5C542] p-1 rounded-full border border-[#F5C542]/30">
                            <CheckCircle size={14} />
                         </div>
                    )}
                </div>
                <p className="text-gray-400 text-sm line-clamp-2 mb-4 h-10">
                    {module.description}
                </p>

                <div className="flex items-center justify-between text-xs text-gray-500 mb-6">
                    <div className="flex items-center gap-1">
                        <BookOpen size={14} />
                        <span>{totalLessons} Lessons</span>
                    </div>
                    <div className="flex items-center gap-1 font-medium">
                        {isStarted ? (
                            <span className="text-[#F5C542] uppercase">{progressPercent}% Progress</span>
                        ) : (
                            <>
                                <Clock size={14} />
                                <span>~{lessons.reduce((acc, l) => acc + parseInt(l.duration || 10), 0)} min</span>
                            </>
                        )}
                    </div>
                </div>

                <Link
                    to={`/learn/${module.slug}`}
                    className={`inline-flex items-center gap-2 text-sm font-bold px-4 py-3 rounded-xl transition-all w-full justify-center ${
                        isCompleted 
                            ? "bg-[#F5C542]/10 text-[#F5C542] border border-[#F5C542]/20 hover:bg-[#F5C542] hover:text-black" 
                            : "bg-white/5 text-white hover:bg-[#F5C542] hover:text-black border border-white/5 hover:border-[#F5C542]"
                    }`}
                >
                    {isCompleted ? "Course Completed" : isStarted ? "Resume Learning" : "Start Course"} 
                    <ArrowRight size={16} />
                </Link>
            </div>
        </motion.div>
    );
};

export default ModuleCard;
