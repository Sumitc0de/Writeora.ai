const mongoose = require("mongoose");
const LearnModule = require("../models/learnModule.model");
const Lesson = require("../models/lesson.model");
const User = require("../models/users.model"); // Assuming users model exists
require("dotenv").config({ path: "./backend/.env" });

async function populate() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB.");

        const adminUser = await User.findOne();
        if (!adminUser) {
            console.error("No user found in database to assign as creator.");
            process.exit(1);
        }

        const moduleSlug = "prompt-engineering-masterclass";
        let module = await LearnModule.findOne({ slug: moduleSlug });

        if (!module) {
            console.log(`Module '${moduleSlug}' not found. Creating it...`);
            module = await LearnModule.create({
                title: "Prompt Engineering Masterclass",
                slug: moduleSlug,
                description: "Master the art and science of communicating effectively with AI models.",
                image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000",
                level: "Intermediate",
                createdBy: adminUser._id
            });
            console.log(`Created Module: ${module.title}`);
        }

        const lessons = [
            {
                title: "Introduction to Prompt Engineering",
                slug: "intro-to-prompting",
                content: `<h1>Introduction to Prompt Engineering</h1><p>Prompt engineering is the process of structuring text that can be interpreted and understood by a generative AI model. It is the bridge between human language and machine logic.</p><h2>Why it matters?</h2><p>The quality of your output is directly proportional to the quality of your input (GIGO - Garbage In, Garbage Out). By mastering prompting, you can:<ul><li>Reduce hallucinations</li><li>Get more accurate and professional results</li><li>Save time and tokens</li></ul></p>`,
                duration: "10 mins"
            },
            {
                title: "Context is King: The Power of Background Info",
                slug: "contextual-prompting",
                content: `<h1>Context is King</h1><p>Models are great at following instructions, but they don't know who you are or what your specific goals are unless you tell them.</p><h2>The "Persona" Technique</h2><p>Always start by giving the AI a role. Instead of "Write a workout plan", try "Act as a professional fitness coach with 20 years of experience in strength training. Design a plan for a beginner starting with home equipment."</p><h2>Adding Constraints</h2><p>Setting boundaries is just as important as giving instructions. Examples include word counts, tone (formal vs casual), and target audience.</p>`,
                duration: "15 mins"
            },
            {
                title: "Instructional Frameworks: Crafting Perfect Prompts",
                slug: "prompt-frameworks",
                content: `<h1>Instructional Frameworks</h1><p>Consistent prompts yield consistent results. Use the <b>Task-Context-Instruction</b> framework:</p><ul><li><b>Task:</b> What exactly do you want the AI to do?</li><li><b>Context:</b> Background information or persona.</li><li><b>Instructions:</b> Step-by-step guidance or formatting rules.</li></ul><p>Example: "Task: Summarize this text. Context: This is a complex medical study. Instructions: Use simple English, be brief, and highlight key findings in bullet points."</p>`,
                duration: "20 mins"
            },
            {
                title: "Zero-Shot vs Few-Shot Prompting",
                slug: "zero-vs-few-shot",
                content: `<h1>Zero-Shot vs Few-Shot</h1><p>These terms refer to how many examples you provide the model.</p><h2>Zero-Shot</h2><p>Asking a question directly without prior examples. Good for simple or general knowledge tasks.</p><h2>Few-Shot</h2><p>Providing 2-5 examples of the input and desired output *before* asking your final question. This is incredibly powerful for complex logic, creative writing styles, or specific formatting requirements.</p>`,
                duration: "15 mins"
            },
            {
                title: "Chain of Thought: Logical Reasoning with AI",
                slug: "chain-of-thought",
                content: `<h1>Chain of Thought (CoT)</h1><p>Complex reasoning tasks often lead to errors if the model "jumps" to a conclusion too quickly.</p><h2>The Magic Clause</h2><p>Adding the phrase <b>"Let's think step by step"</b> at the end of your prompt dramatically improves accuracy. It forces the model to breakdown the logical steps before giving the final answer.</p><h2>Step-by-Step Examples</h2><p>Instead of just providing an answer key, show the model *how* the problem is solved in your few-shot examples. This helps the AI learn the logic behind the solution.</p>`,
                duration: "12 mins"
            }
        ];

        for (const lData of lessons) {
            const existingLesson = await Lesson.findOne({ module: module._id, slug: lData.slug });
            if (!existingLesson) {
                await Lesson.create({
                    module: module._id,
                    title: lData.title,
                    slug: lData.slug,
                    content: lData.content,
                    duration: lData.duration
                });
                console.log(`Created Lesson: ${lData.title}`);
            } else {
                console.log(`Lesson already exists: ${lData.title}`);
            }
        }

        console.log("Database population complete.");
        process.exit();
    } catch (err) {
        console.error("Population error:", err.message);
        process.exit(1);
    }
}

populate();
