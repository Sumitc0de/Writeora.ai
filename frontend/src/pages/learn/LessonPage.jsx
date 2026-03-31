import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getModuleBySlug, getLesson, getUserProgress, markLessonComplete } from "../../service/learnService";
import LessonSidebar from "../../components/learn/LessonSidebar";
import LessonContent from "../../components/learn/LessonContent";
import Background from "../../components/Background";
import { useSEO } from "../../hooks/useSEO";

const LessonPage = () => {
    const { moduleName, lessonSlug } = useParams();
    const navigate = useNavigate();
    const [module, setModule] = useState(null);
    const [lesson, setLesson] = useState(null);
    const [completedLessons, setCompletedLessons] = useState([]);
    const [loading, setLoading] = useState(true);

    useSEO({
        title: lesson ? `${lesson.title} - ${module?.title}` : "Lesson Loading...",
    });

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const modData = await getModuleBySlug(moduleName);
                const lesData = await getLesson(moduleName, lessonSlug);
                setModule(modData);
                setLesson(lesData);

                // Fetch progress if logged in
                try {
                    const progress = await getUserProgress();
                    setCompletedLessons(progress || []);
                } catch (err) {
                    console.log("Not logged in or error fetching progress");
                }
            } catch (error) {
                console.error("Error fetching lesson data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [moduleName, lessonSlug]);

    const handleCompleteAndNext = async () => {
        if (!lesson || !module) return;

        // 1. Mark as complete in backend
        try {
            await markLessonComplete(lesson._id);
            setCompletedLessons(prev => [...new Set([...prev, lesson._id])]);
        } catch (err) {
            console.error("Failed to mark lesson as complete:", err);
            // Continue to next anyway? or show error?
        }

        // 2. Find next lesson
        const currentIndex = module.lessons.findIndex(l => l.slug === lesson.slug);
        if (currentIndex < module.lessons.length - 1) {
            const nextLesson = module.lessons[currentIndex + 1];
            navigate(`/learn/${module.slug}/lesson/${nextLesson.slug}`);
        } else {
            // End of module
            navigate(`/learn/${module.slug}`);
        }
    };

    if (loading) return <div className="bg-[#050505] min-h-screen text-white pt-24 text-center">Loading...</div>;
    if (!module || !lesson) return <div className="bg-[#050505] min-h-screen text-white pt-24 text-center">Lesson not found.</div>;

    return (
        <div className="min-h-screen bg-[#050505] text-white flex pt-[72px]">
            <Background />
            <LessonSidebar 
                module={module} 
                currentLessonSlug={lesson.slug} 
                completedLessons={completedLessons} 
            />

            <div className="flex-1 min-w-0 overflow-y-auto h-[calc(100vh-72px)]">
                <LessonContent 
                    lesson={lesson} 
                    module={module} 
                    onCompleteNext={handleCompleteAndNext}
                />
            </div>
        </div>
    );
};

export default LessonPage;
