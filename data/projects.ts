export interface Project {
    id: number;
    title: string;
    description: string;
    longDescription: string;
    technologies: string[];
    image: string;
    category: string;
}

export const projects: Project[] = [
    {
        id: 1,
        title: "AI-Powered Assistant",
        description: "An intelligent assistant that processes natural language to automate daily workflows.",
        longDescription: "Built with OpenAI API and Python, this assistant handles scheduling, summarization, and data retrieval tasks with high accuracy. It integrates seamlessly with existing calendar and email systems.",
        technologies: ["OpenAI API", "Python", "React", "Vector DB"],
        image: "/projects/ai-assistant.jpg",
        category: "AI Development"
    },
    {
        id: 2,
        title: "ML Experimentation",
        description: "A framework for testing and validating various ML model architectures.",
        longDescription: "Designed to benchmark model performance across different datasets, this project helps in selecting the right architecture for specific tasks using rigorous validation metrics.",
        technologies: ["PyTorch", "Pandas", "Matplotlib", "Jupyter"],
        image: "/projects/ml-experimentation.jpg",
        category: "Machine Learning"
    },
    {
        id: 3,
        title: "Prompt Optimizer",
        description: "A tool for refining and evaluating LLM prompts systematically.",
        longDescription: "Uses A/B testing and automated evaluation metrics to improve prompt performance and reduce hallucinations in production AI systems. Features a visual interface for prompt versioning.",
        technologies: ["LangChain", "Python", "LLM Eval", "React"],
        image: "/projects/prompt-optimizer.jpg",
        category: "Prompt Engineering"
    },
    {
        id: 4,
        title: "AI Automation Tool",
        description: "Automates repetitive digital tasks using computer vision and intelligent agents.",
        longDescription: "Leverages computer vision and LLMs to interact with GUI applications, automating complex workflows that lack APIs. It dramatically reduces manual data entry time.",
        technologies: ["Python", "OpenCV", "AutoGPT", "Selenium"],
        image: "/projects/ai-automation.png",
        category: "Automation"
    }
];
