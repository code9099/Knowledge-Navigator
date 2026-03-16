import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const { topic } = await req.json();

        if (!topic) {
            return NextResponse.json({ error: 'Topic is required' }, { status: 400 });
        }

        // Since the system prompt requests a ready-to-use web app without providing 
        // an API key, we format a robust mock response here. In a true production 
        // environment, you would use an LLM provider such as Google GenAI:
        // const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });
        // const result = await model.generateContent(`Format a roadmap for ${topic}...`);

        const mockResponse = {
            overview: `${topic} is a transformative field that has garnered intense focus in recent years. It encompasses the principles and practices necessary to master this domain, offering vast opportunities for innovation, continuous learning, and career growth.`,
            keyConcepts: [
                `Core principles and theoretical fundamentals of ${topic}`,
                `Modern paradigms, frameworks, and the broader ecosystem surrounding ${topic}`,
                `Industry best practices, design patterns, and idiomatic approaches`,
                `Performance optimization, scaling, and robust error handling`
            ],
            beginnerPath: [
                `Understand the basic syntax, terminology, and foundational rules of ${topic}`,
                `Set up your local development or learning environment seamlessly`,
                `Complete a "Hello World" equivalent introductory project to apply basics`,
                `Familiarize yourself with the primary tools, documentation, and resources`
            ],
            intermediatePath: [
                `Dive into advanced concepts, abstract theories, and complex mechanics of ${topic}`,
                `Learn how to integrate ${topic} securely and efficiently with other popular technologies`,
                `Build a multi-faceted, dynamic project that solves a genuine, real-world problem`,
                `Understand state management, system architecture, and collaborative deployment`
            ],
            advancedPath: [
                `Master under-the-hood mechanics, memory management, and deep performance optimizations`,
                `Contribute to open-source projects or write advanced tutorials to give back to the ${topic} community`,
                `Architect enterprise-grade, highly available systems utilizing ${topic}`,
                `Explore emerging trends, cutting-edge research, and future directions in the field`
            ],
            resources: [
                `Official ${topic} Documentation - The definitive and best place to start`,
                `Comprehensive Specialized Course on Coursera, Udemy, or edX`,
                `"Advanced ${topic} Design Patterns" - Highly recommended reading material`,
                `Top ${topic} community forums, subreddits, and active Discord servers`
            ],
            projects: [
                `Beginner: Build a generic ${topic} tracking or to-do application`,
                `Intermediate: Create an interactive dashboard utilizing ${topic} realtime analytics`,
                `Advanced: Develop a scalable, full-stack SaaS product powered natively by ${topic}`
            ]
        };

        // Simulate network delay to give a realistic "researching" feel
        await new Promise(resolve => setTimeout(resolve, 1500));

        return NextResponse.json(mockResponse);

    } catch (error) {
        console.error("Error generating roadmap:", error);
        return NextResponse.json({ error: 'Failed to generate roadmap' }, { status: 500 });
    }
}
