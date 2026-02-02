import CTA from "../components/CTA";
import { Timeline } from "../components/Timeline";
import { experiences, skills } from "../constants";

const About = () => {
    return (
        <section className='max-container'>
            <h1 className='head-text'>
                Hello, I'm <span className='blue-gradient_text font-semibold drop-shadow'>Sergei</span>
            </h1>

            <div className='mt-5 flex flex-col gap-3 text-slate-500'>
                <p>Junior Engineer based in Moscow.
                    Believes code, like reality, is a starting point — not a limitation.
                </p>
            </div>

            <div className='py-10 flex flex-col'>
                <h3 className='subhead-text'>My Skills</h3>

                <div className='mt-16 flex flex-wrap gap-12'>
                    {skills.map((skill) => (
                        <div className='block-container w-20 h-20' key={skill.name}>
                            <div className='btn-back rounded-xl' />
                            <div className='btn-front rounded-xl flex justify-center items-center'>
                                <img
                                    src={skill.imageUrl}
                                    alt={skill.name}
                                    className='w-1/2 h-1/2 object-contain'
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ✅ Заменяем весь блок с таймлайном на новый компонент */}
            <div className='mt-5 flex flex-col gap-3 text-slate-500'>
                <p>
                    Started with 3D modeling in Blender back in 2023 — that sparked my obsession with spatial data and interactive visualizations.
                    Dived into Python for scientific computing in 2025, exploring mathematical foundations and data processing.
                    Leveled up to JavaScript/React stack in 2026, building modern web apps with a focus on security and clean architecture.
                    Now geeking out on computer vision and immersive digital spaces.
                </p>
                <p>
                    From crafting simple 3D models to creating digital environments with various programming languages and cutting-edge technologies —
                    always shipping, always learning.
                </p>
            </div>
            <Timeline experiences={experiences} />
            <hr className="border-slate-200" />
            <CTA />
        </section>
    )
}

export default About;
