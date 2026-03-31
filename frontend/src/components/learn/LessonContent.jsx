import { Clock, Share2, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const LessonContent = ({ lesson, module, onCompleteNext }) => {
    const navigate = useNavigate();
    if (!lesson) return null;

    const currentIndex = module.lessons.findIndex(l => l.slug === lesson.slug);
    const prevLesson = currentIndex > 0 ? module.lessons[currentIndex - 1] : null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            key={lesson._id}
            className="max-w-4xl mx-auto py-10 px-6 md:px-12"
        >
            <div className="mb-12 border-b border-white/10 pb-8">
                <div className="flex items-center gap-2 text-[#F5C542] text-xs font-bold uppercase tracking-widest mb-4">
                    <span>{module.title}</span>
                    <span>•</span>
                    <span>Lesson</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                    {lesson.title}
                </h1>
                <div className="flex items-center gap-6 text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                        <Clock size={16} />
                        <span>{lesson.duration} read</span>
                    </div>
                    <button className="flex items-center gap-2 hover:text-white transition-colors">
                        <Share2 size={16} />
                        <span>Share</span>
                    </button>
                </div>
            </div>

            <article 
                className="prose prose-invert prose-lg max-w-none mb-16"
                dangerouslySetInnerHTML={{ __html: lesson.content }}
            />

            <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row gap-4 justify-between items-center">
                {prevLesson ? (
                    <button 
                        onClick={() => navigate(`/learn/${module.slug}/lesson/${prevLesson.slug}`)}
                        className="w-full md:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 transition-all group"
                    >
                        <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                        <span>Previous Lesson</span>
                    </button>
                ) : (
                    <div />
                )}
                
                <button 
                    onClick={onCompleteNext}
                    className="w-full md:w-auto flex items-center justify-center gap-2 px-10 py-4 rounded-xl bg-[#F5C542] text-black font-bold hover:bg-[#F5C542]/90 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-[#F5C542]/10"
                >
                    <span>Mark as Complete & Next</span>
                    <ChevronRight size={20} />
                </button>
            </div>
        </motion.div>
    );
};

export default LessonContent;
