import '@fortawesome/fontawesome-free/css/all.min.css';
import '../styles/Home.css'
import Skills from './Skills';
import Socials from './Socials';
import ExperienceCard from './ExperienceCard';
import WorkCard from './WorkCard';
import AwardCard from './AwardCard';
import { latestWork } from '../data/work';
import awards from '../data/awards';
import { newestFirst } from '../utils/awardDates';
import experience from '../data/experience';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className='display flex flex-col items-center'>
            <section id="intro" className="min-h-[90vh]">
                <div className="container flex flex-col items-center justify-center gap-2">
                    <img className="avatar" src="technicallyti.webp" alt="Illustrated portrait of Tarika Birch" width={1000} height={1000} />
                    <div id="cursor-container-landing">
                        <img className="developer-cursor" src="assets/cursors/developer-cursor.png" alt="" width={500} height={500} />
                        <img className="designer-cursor" src="assets/cursors/designer-cursor.png" alt="" width={500} height={500} />
                        <img className="artist-cursor" src="assets/cursors/artist-cursor.png" alt="" width={500} height={500} />
                    </div>
                    <h1 className='text-5xl md:text-6xl mb-1'>Tarika Birch</h1>
                    <img className="frontend" src="software-engineer.png" alt="Software Engineer" width={1124} height={157} />

                    <a className="text-lg resume-button rounded mt-5 px-6 py-1 flex gap-2 items-center hover:scale-105 ease-in"
                        download="Tarika_Birch-Resume.pdf" href="assets/Tarika_Birch-Resume.pdf">
                        <i className="fa-regular fa-circle-down mr-1"></i>
                        <p>Resume</p>
                    </a>

                    <Socials />
                </div>
            </section>

            <div className='divider p-20'></div>

            <section id="tools" className="min-h-[80vh] pt-6 min-w-full flex flex-col items-center">
                <div className="container flex flex-col items-center justify-center gap-2">
                    <h1 className='text-2xl md:text-4xl'>Bringing Ideas To Life</h1>

                    <Skills />
                </div>
            </section>

            <section id="experience-about" className="p-6">
                <div className="container">
                    <h1 className='text-2xl md:text-4xl'>Who Am I?</h1>
                    <div className="who-am-i flex flex-col items-center justify-center gap-4 mt-6">
                    <img
                        className="profile-photo"
                        src="assets/tarika-birch-portrait.webp"
                        alt="Portrait of Tarika Birch"
                        width={240}
                        height={240}
                        loading="lazy"
                        decoding="async"
                        data-aos="zoom-in"
                        data-aos-duration="800"
                        data-aos-once="true"
                    />
                    <div className="flex flex-col items-center justify-center gap-2">
                        <p className='md:text-lg p-2 pt-1 md:p-6 md:pt-1 opacity-80'>Software engineer who enjoys crafting user-friendly experiences</p>

                        <div className='flex flex-col md:flex-row gap-4 grid sm:grid-cols-2 md:grid-cols-2'
                            data-aos="zoom-out"
                            data-aos-duration="800"
                            data-aos-easing="ease-in-out">
                            <div className='about-card px-6 flex items-center gap-4 min-h-[25%]'>
                                <p className='text-5xl'>📚</p>
                                <div className='text-start'>
                                    <p className='pb-1'>BSc. Computer Science with Management</p>
                                    <p className='pb-1'>First Class Honours</p>
                                    <p className='opacity-80'>GPA: 3.89</p>
                                </div>
                            </div>

                            <a target="_blank" rel="noopener noreferrer" href="https://www.tessera-studios.com" className='about-card about-card-link px-6 flex items-center gap-4'>
                                <p className='text-5xl' aria-hidden="true">💻</p>
                                <div className='text-start w-full'>
                                    <p className='pb-1'>
                                        Founder of Tessera Studios
                                        <i className="fa-solid fa-arrow-up-right-from-square about-card-link-icon ml-2" aria-hidden="true"></i>
                                    </p>
                                    <p className='opacity-80'>Software Development Company</p>
                                </div>
                            </a>

                            <a target="_blank" rel="noopener noreferrer" href="https://querenciastudios.company.site" className='about-card about-card-link px-6 flex items-center gap-4'>
                                <p className='text-5xl' aria-hidden="true">🎨</p>
                                <div className='text-start w-full'>
                                    <p className='pb-1'>
                                        Founder of Querencia Studios
                                        <i className="fa-solid fa-arrow-up-right-from-square about-card-link-icon ml-2" aria-hidden="true"></i>
                                    </p>
                                    <p className='opacity-80'>Art & Design Company</p>
                                </div>
                            </a>

                            <div className='about-card px-6 flex items-center gap-4'>
                                <p className='text-5xl'>🏆</p>
                                <div className='text-start'>
                                    <p className='pb-1'>Award-Winning Artist</p>
                                    <p className='opacity-80'>{new Date().getFullYear() - 2016} years of experience</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    </div>
                </div>
            </section>

            <section id="experience" className="my-10 py-10">
                <div id="experience-jobs" className='mt-10 md:mt-0'>
                    <h1 className="text-2xl">Education</h1>

                    <div className="experience-container flex flex-col gap-4 mt-4 p-2 pb-10">
                        <ExperienceCard
                            title="BSc. Computer Science with Management"
                            company="University of the West Indies, Cave Hill"
                            startDate="Sep 2021"
                            endDate="May 2025"
                            location="GPA: 3.89"
                            logo="assets/logos/uwi.webp"
                            highlights={[
                                "Graduated with First Class Honours (GPA 3.89)",
                                "Vice President (Jan–May 2025) and Secretary (Sep 2023–Jan 2025) of the Computer Science Society, Faculty of Science and Technology",
                                "Received the Faculty of Science and Technology Student Award in 2022 and 2023",
                                "Project Manager for NarcoTech Physio Reminder, recognised as the top-performing project in COMP2225 Software Engineering (2023/24)",
                                "Designed the covers of the Faculty of Science and Technology Undergraduate and Postgraduate Handbooks and Registration Guide",
                                "Relevant coursework: Software Engineering, UI Design, Fundamentals of AI, Algorithms, Data Structures, Object-Oriented Programming, Computer Graphics and DBMS",
                            ]}
                        />
                    </div>

                    <h1 className="text-2xl">Experience</h1>

                    <div data-aos="fade-up"
                        data-aos-duration="700"
                        data-aos-once="true"
                        data-aos-easing="ease-in-out"
                        className="experience-container flex flex-col gap-4 mt-4 p-2">
                        {experience.map((experience, index) => {
                            return (
                                <ExperienceCard
                                    key={`${experience.company}-${experience.title}`}
                                    title={experience.title}
                                    company={experience.company}
                                    startDate={experience.startDate}
                                    endDate={experience.endDate}
                                    location={experience.location}
                                    logo={experience.logo}
                                    highlights={experience.highlights}
                                    defaultOpen={index === 0}
                                />
                            )
                        })}
                    </div>
                </div>
            </section>

            <section id="projects" className='w-full p-2 md:p-10'>
                <div className='flex justify-between px-8'>
                    <h1 className="text-2xl">Latest Projects</h1>
                    <Link to='/work' className='hover:text-purple-300 ease-in duration-200'>View All</Link>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-4 p-6'>
                    {latestWork.slice(0, 3).map((item) => (
                        <WorkCard key={item.id} item={item} />
                    ))}
                </div>

            </section>

            <section id="awards" className='w-full p-10 px-2 md:p-10 my-12 md:my-0'>
                <div className='flex justify-between px-8'>
                    <h1 className="text-2xl">Awards</h1>
                    <Link to="/awards?type=award" className='hover:text-purple-300 ease-in duration-200'>View All</Link>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-4 p-6'>
                    {awards.filter((award) => award.type === "award").sort(newestFirst).slice(0, 3).map((award) => (
                        <AwardCard key={award.id} {...award} />
                    ))}
                </div>

            </section>

            <section id="certificates" className='w-full p-2 md:p-10'>
                <div className='flex justify-between px-8'>
                    <h1 className="text-2xl">Certificates</h1>
                    <Link to="/awards?type=certificate" className='hover:text-purple-300 ease-in duration-200'>View All</Link>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-4 p-6'>
                    {awards
                        .filter((award) => award.type === "certificate")
                        .sort(newestFirst)
                        .slice(0, 3)
                        .map((award) => (
                            <AwardCard key={award.id} {...award} />
                        ))}
                </div>
            </section>

            <section className='h-[40vh] md:h-screen p-10'>
                <div
                    data-aos="zoom-in"
                    data-aos-duration="800"
                    data-aos-delay="200"
                    data-aos-once="true"
                    data-aos-easing="ease-in-out"
                    className='h-full flex justify-center items-center'>
                    <img src="software-engineer.png" alt='Software Engineer' className='frontend-footer' width={1124} height={157} loading="lazy" />
                </div>
            </section>

            <section className='p-10'>
                <p>Made with <i className="fa-regular fa-heart"></i> by Tarika Birch</p>
            </section>
        </div>
    )
}

export default Home