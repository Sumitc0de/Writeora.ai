import React from "react";
import { Link, useParams } from "react-router-dom";
import { CheckCircle, PlayCircle, Lock } from "lucide-react";

const LessonSidebar = ({ module, currentLessonSlug, completedLessons = [] }) => {
    const totalLessons = module.lessons.length;
    const completedCount = module.lessons.filter(l => completedLessons.includes(l._id)).length;
    const progressPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

    return (
        <div className="w-full lg:w-80 bg-[#1A1A1A] border-r border-white/10 h-[calc(100vh-80px)] overflow-y-auto sticky top-20 hidden lg:block">
            <div className="p-6 border-b border-white/10">
                <Link to="/learn" className="text-xs text-gray-500 hover:text-white mb-2 block">
                    &larr; Back to Courses
                </Link>
                <h2 className="text-lg font-bold text-white line-clamp-1" title={module.title}>
                    {module.title}
                </h2>
                <div className="mt-2 w-full bg-white/5 rounded-full h-1.5">
                    <div 
                        className="bg-[#F5C542] h-1.5 rounded-full transition-all duration-500" 
                        style={{ width: `${progressPercent}%` }}
                    />
                </div>
                <p className="text-xs text-gray-500 mt-2">{progressPercent}% Completed</p>
            </div>

            <div className="p-2">
                {module.lessons.map((lesson, idx) => {
                    const isActive = lesson.slug === currentLessonSlug;
                    const isCompleted = completedLessons.includes(lesson._id);
                    
                    return (
                        <Link
                            key={lesson._id}
                            to={`/learn/${module.slug}/lesson/${lesson.slug}`}
                            className={`flex items-center gap-3 p-3 rounded-lg mb-1 transition-colors ${isActive
                                    ? "bg-[#F5C542]/10 border border-[#F5C542]/20"
                                    : "hover:bg-white/5 border border-transparent"
                                }`}
                        >
                            <div
                                className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center border ${
                                    isCompleted 
                                        ? "border-[#F5C542] bg-[#F5C542] text-black" 
                                        : isActive
                                            ? "border-[#F5C542] text-[#F5C542]"
                                            : "border-gray-700 text-gray-700"
                                    }`}
                            >
                                {isCompleted ? (
                                    <CheckCircle size={14} />
                                ) : isActive ? (
                                    <PlayCircle size={14} />
                                ) : (
                                    <span className="text-xs">{idx + 1}</span>
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p
                                    className={`text-sm font-medium truncate ${isActive || isCompleted ? "text-white" : "text-gray-300"
                                        }`}
                                >
                                    {lesson.title}
                                </p>
                                <p className="text-[10px] text-gray-500">{lesson.duration}</p>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
};

export default LessonSidebar;
