import React, { useState, useEffect } from "react";
import { getModules, getUserProgress } from "../../service/learnService";
import ModuleCard from "../../components/learn/ModuleCard";
import Background from "../../components/Background";
import { useSEO } from "../../hooks/useSEO";

const LearnHome = () => {
    const [modules, setModules] = useState([]);
    const [completedLessons, setCompletedLessons] = useState([]);
    const [loading, setLoading] = useState(true);

    useSEO({
        title: "Master AI & Prompt Engineering - Writeora Academy",
        description: "Accelerate your career with our free, structured courses on Generative AI, Prompt Engineering, and Modern Full-Stack Development. Designed for the agentic age.",
        keywords: "learn prompt engineering, free ai courses, LLM training, master generative ai, prompt engineering masterclass, writeora academy",
        schema: {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "AI Learning Modules",
            "description": "Structured curriculum for mastering AI and modern development."
        }
    });

    useEffect(() => {
        const fetchAll = async () => {
            setLoading(true);
            try {
                const mods = await getModules();
                setModules(mods);

                try {
                    const progress = await getUserProgress();
                    setCompletedLessons(progress || []);
                } catch (err) {
                    console.log("No progress found or not logged in");
                }
            } catch (error) {
                console.error("Error fetching learning modules:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAll();
    }, []);

    if (loading) return <div className="min-h-screen bg-[#050505] pt-24 text-center text-white">Loading Modules...</div>;

    return (
        <div className="min-h-screen bg-[#050505] text-white pt-24 pb-20 px-4 sm:px-6 lg:px-20 relative overflow-hidden">
            <Background />

            <div className="max-w-7xl mx-auto z-10 relative">
                <div className="mb-16 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Start <span className="text-[#F5C542]">Learning</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Master new skills with our structured learning modules.
                        From AI fundamentals to advanced coding techniques.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {modules.map((module, index) => (
                        <ModuleCard 
                            key={module._id} 
                            module={module} 
                            index={index} 
                            completedLessons={completedLessons}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LearnHome;
