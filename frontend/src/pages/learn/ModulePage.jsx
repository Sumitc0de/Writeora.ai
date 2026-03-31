import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getModuleBySlug, getUserProgress } from "../../service/learnService";
import Background from "../../components/Background";
import { PlayCircle, Clock, ChevronLeft, CheckCircle } from "lucide-react";
import { useSEO } from "../../hooks/useSEO";

const ModulePage = () => {
    const { moduleName } = useParams();
    const [module, setModule] = useState(null);
    const [completedLessons, setCompletedLessons] = useState([]);
    const [loading, setLoading] = useState(true);

    useSEO({
        title: module ? `${module.title}` : "Loading Course...",
        description: module?.description || "Master AI skills with Writeora Academy.",
        keywords: module ? `learn ${module.title}, ${module.title} course, free ai training, writeora academy` : "AI Course",
        image: module?.image,
        schema: module ? {
            "@context": "https://schema.org",
            "@type": "Course",
            "name": module.title,
            "description": module.description,
            "provider": {
                "@type": "Organization",
                "name": "Writeora Academy",
                "sameAs": "https://writeora.ai/learn"
            },
            "courseCode": module.slug,
            "educationalLevel": module.level
        } : null
    });

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const data = await getModuleBySlug(moduleName);
                setModule(data);

                try {
                    const progress = await getUserProgress();
                    setCompletedLessons(progress || []);
                } catch (err) {
                    console.log("No progress found or not logged in");
                }
            } catch (error) {
                console.error("Error fetching module:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [moduleName]);

    if (loading) return <div className="min-h-screen bg-[#050505] pt-24 text-center text-white">Loading...</div>;
    if (!module) return <div className="min-h-screen bg-[#050505] pt-24 text-center text-white">Course not found.</div>;

    const completedCount = module.lessons.filter(l => completedLessons.includes(l._id)).length;
    const progressPercent = module.lessons.length > 0 ? Math.round((completedCount / module.lessons.length) * 100) : 0;

    return (
        <div className="min-h-screen bg-[#050505] text-white pt-24 pb-20 px-4 sm:px-6 lg:px-20 relative overflow-hidden">
            <Background />

            <div className="max-w-4xl mx-auto z-10 relative">
                <Link to="/learn" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
                    <ChevronLeft size={20} /> Back to Courses
                </Link>

                {/* Header */}
                <div className="flex flex-col md:flex-row gap-8 mb-12 items-start bg-white/5 p-8 rounded-2xl border border-white/10">
                    <img
                        src={module.image}
                        alt={module.title}
                        className="w-full md:w-64 aspect-video object-cover rounded-xl border border-white/10 shadow-2xl"
                    />
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                             <h1 className="text-4xl font-bold">{module.title}</h1>
                             {progressPercent > 0 && (
                                 <span className="text-[#F5C542] text-sm font-bold">{progressPercent}% DONE</span>
                             )}
                        </div>
                        <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                            {module.description}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span className="bg-[#F5C542]/10 text-[#F5C542] px-3 py-1 rounded-full border border-[#F5C542]/20 font-medium">
                                {module.lessons.length} Lessons
                            </span>
                            <span className="flex items-center gap-1">
                                <Clock size={14} /> 2 Hours
                            </span>
                        </div>
                    </div>
                </div>

                {/* Lesson List */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold">Course Content</h2>
                        <p className="text-sm text-gray-500">{completedCount} of {module.lessons.length} lessons completed</p>
                    </div>
                    
                    {module.lessons.map((lesson, idx) => {
                        const isCompleted = completedLessons.includes(lesson._id);
                        return (
                            <Link
                                key={lesson._id}
                                to={`/learn/${module.slug}/lesson/${lesson.slug}`}
                                className={`flex items-center justify-between p-5 bg-[#1A1A1A] border rounded-xl transition-all group ${
                                    isCompleted 
                                        ? "border-[#F5C542]/20 bg-[#F5C542]/5" 
                                        : "border-white/10 hover:border-[#F5C542]/50 hover:bg-[#F5C542]/5"
                                }`}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-sm transition-all ${
                                        isCompleted 
                                            ? "bg-[#F5C542] text-black" 
                                            : "bg-white/5 text-gray-400 group-hover:text-[#F5C542] group-hover:bg-[#F5C542]/10"
                                    }`}>
                                        {isCompleted ? <CheckCircle size={20} /> : idx + 1}
                                    </div>
                                    <div>
                                        <h3 className={`font-semibold transition-colors ${
                                            isCompleted ? "text-white" : "text-gray-200 group-hover:text-[#F5C542]"
                                        }`}>{lesson.title}</h3>
                                        <p className="text-xs text-gray-500 mt-1">{lesson.duration} read</p>
                                    </div>
                                </div>
                                <div className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                                    isCompleted ? "text-[#F5C542]" : "text-gray-600 group-hover:text-[#F5C542]"
                                }`}>
                                    <span>{isCompleted ? "Completed" : "Start"}</span>
                                    <PlayCircle size={20} />
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default ModulePage;
