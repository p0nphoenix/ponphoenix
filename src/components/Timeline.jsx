import { useScroll, useTransform, motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

export const Timeline = ({ experiences }) => {
    const ref = useRef(null);
    const containerRef = useRef(null);
    const [height, setHeight] = useState(0);

    useEffect(() => {
        const updateHeight = () => {
            if (ref.current) {
                const rect = ref.current.getBoundingClientRect();
                setHeight(rect.height);
            }
        };

        updateHeight();
        window.addEventListener('resize', updateHeight);

        return () => window.removeEventListener('resize', updateHeight);
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 10%", "end 50%"],
    });

    const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
    const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

    return (
        <div
            className="max-container py-16"
            ref={containerRef}
            role="region"
            aria-label="Work Experience Timeline"
        >
            <h3 className='subhead-text mb-12'>Work Experience</h3>
            <div ref={ref} className="relative pb-20">
                {experiences.map((experience, index) => (
                    <article
                        key={experience.id || experience.company_name || index}
                        className="flex justify-start pt-10 md:pt-20 md:gap-8"
                    >
                        {/* Левая колонка с иконкой */}
                        <div className="sticky z-40 flex flex-col items-center
                         self-start max-w-xs md:flex-row top-20
                          lg:max-w-sm md:w-full">
                            {/* Иконка точки */}
                            <div
                                className="absolute flex items-center
                                 justify-center w-8 h-8 rounded-full
                                  -left-4 shadow-lg"
                                style={{ backgroundColor: experience.iconBg }}
                                aria-hidden="true"
                            >
                                <img
                                    src={experience.icon}
                                    alt={`${experience.title} - ${experience.company_name}`}
                                    className="w-1/2 h-1/2 object-contain"
                                    onError={(e) => e.target.style.display = 'none'}
                                />
                            </div>

                            {/* Информация (дата, компания, должность) */}
                            <div className="flex-col hidden md:flex md:pl-16 gap-1">
                                <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                                    {experience.date}
                                </h3>
                                <h3 className="text-base font-bold text-black dark:text-white">
                                    {experience.title}
                                </h3>
                                <h4 className="text-sm text-blue-600 dark:text-blue-400">
                                    {experience.company_name}
                                </h4>
                            </div>
                        </div>

                        {/* Правая колонка с описанием */}
                        <div className="relative w-full pl-16 pr-4 md:pl-4">
                            {/* Мобильная версия информации */}
                            <div className="md:hidden block mb-4">
                                <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                                    {experience.date}
                                </h3>
                                <h3 className="text-base font-bold text-black dark:text-white mt-1">
                                    {experience.title}
                                </h3>
                                <h4 className="text-sm text-blue-600 dark:text-blue-400">
                                    {experience.company_name}
                                </h4>
                            </div>

                            {/* Список задач */}
                            <ul className="space-y-2">
                                {experience.points.map((point, idx) => (
                                    <li
                                        key={`point-${index}-${idx}`}
                                        className="flex items-start text-slate-500 dark:text-slate-400 text-sm leading-relaxed"
                                        tabIndex={0}
                                    >
                                        <span className="inline-block w-2 h-2 mt-2 mr-3 rounded-full bg-slate-400 dark:bg-slate-500 flex-shrink-0"></span>
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </article>
                ))}

                {/* Анимированная линия */}
                <div
                    style={{ height: height + "px" }}
                    className="absolute md:left-4 left-4 top-0 w-[2px]
                     bg-gradient-to-b from-transparent via-slate-300 to-transparent
                     [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
                    aria-hidden="true"
                >
                    <motion.div
                        style={{ height: heightTransform, opacity: opacityTransform }}
                        className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-b
                         from-blue-500 via-purple-500 to-transparent"
                        initial={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5 }}
                    />
                </div>
            </div>
        </div>
    );
};
