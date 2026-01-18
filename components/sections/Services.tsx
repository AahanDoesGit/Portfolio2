'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { TextReveal } from '@/components/ui/TextReveal';
import { Marquee } from '@/components/ui/Marquee';

const services = [
    {
        number: '01',
        title: 'AI & Machine Learning Development',
        description: 'I develop and experiment with machine learning models and AI-driven features, focusing on practical applications and real-world problem solving.',
        skills: ['Python, PyTorch', 'Scikit-learn, Pandas', 'Model Training']
    },
    {
        number: '02',
        title: 'AI Applications & Systems',
        description: 'I build AI-powered applications by integrating models, APIs, and intelligent workflows into usable systems and tools.',
        skills: ['OpenAI API, LangChain', 'Next.js, React', 'Vector Databases']
    },
    {
        number: '03',
        title: 'Prompt Engineering & Optimization',
        description: 'I design, test, and refine prompts to improve AI behavior, reliability, and output quality across different use cases.',
        skills: ['Prompt Design', 'LLM Evaluation', 'Workflow Optimization']
    }
];

export default function Services() {
    const containerRef = useRef(null);

    return (
        <section ref={containerRef} id="services" className="min-h-screen py-20 px-6 relative overflow-hidden">
            {/* Background Marquee */}
            <div className="absolute top-0 left-0 right-0 mt-20">
                <Marquee text="PRENIT RAJ" className="w-full" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Title */}
                <div className="mb-20">
                    <TextReveal className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8">
                        WHAT I DO /
                    </TextReveal>

                    <div className="flex flex-col md:flex-row md:items-start gap-8 mt-12">
                        <p className="text-xs text-gray-500 uppercase tracking-widest mt-2 shrink-0">(SERVICES)</p>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-base md:text-lg text-gray-300 max-w-2xl leading-relaxed"
                        >
                            I specialize in building AI-powered applications that are intelligent, reliable, and user-friendly.
                            With a focus on machine learning and prompt engineering, I help bring innovative ideas to life.
                        </motion.p>
                    </div>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.number}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-10%" }}
                            transition={{ duration: 0.8, delay: index * 0.2, ease: [0.25, 1, 0.5, 1] }}
                            className="group"
                        >
                            <div className="border-l-2 border-white/20 pl-8 hover:border-white/60 transition-colors duration-500">
                                {/* Number */}
                                <div className="overflow-hidden mb-6">
                                    <motion.div
                                        initial={{ y: "100%" }}
                                        whileInView={{ y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.6, delay: index * 0.2 + 0.1 }}
                                    >
                                        <span className="text-6xl md:text-7xl font-bold text-gray-800 group-hover:text-gray-600 transition-colors duration-500">
                                            ({service.number})
                                        </span>
                                    </motion.div>
                                </div>

                                {/* Title */}
                                <h3 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-gray-300 transition-colors duration-300">
                                    {service.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-400 mb-6 leading-relaxed">
                                    {service.description}
                                </p>

                                {/* Skills */}
                                <div className="space-y-2">
                                    {service.skills.map((skill, idx) => (
                                        <div key={idx} className="flex items-center gap-3">
                                            <span className="text-xs text-gray-600">0{idx + 1}</span>
                                            <span className="text-sm text-gray-300">{skill}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
