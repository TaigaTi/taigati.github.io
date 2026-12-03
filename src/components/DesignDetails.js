import { Link } from "react-router-dom"
import designs from "../data/designs"
import "../styles/DesignDetails.css"
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const prefersReducedMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

function DesignDetails() {
    const id = parseInt(window.location.href.split("/").pop())
    const design = designs.find((design) => design.id === id)

    if (design.caseStudy) {
        return <CaseStudyPage design={design} />
    }

    // Gallery-only designs keep their original centred layout.
    return (
        <div className="design-details flex flex-col items-center pt-10 md:pt-0 px-5 md:px-10 min-h-[80vh]">
            <div className="flex flex-col items-center p-5 md:p-8 md:px-10 rounded-xl min-w-[90%]">
                <h1 className="text-3xl">{design.title}</h1>

                <div className="px-3 mt-4 md:mt-2 flex flex-col items-center w-[85vw] md:w-[55vw] mb-10 md:mb-0">
                    <p className="text-center text-sm md:text-md opacity-80 leading-relaxed">{design.longDescription}</p>
                </div>

                {design.links?.length > 0 && <CaseStudyLinks links={design.links} className="mb-8" />}

                <Gallery images={design.images} title={design.title} className="w-[90vw] h-[50vh] md:h-[70vh]" />
            </div>
        </div>
    )
}

// A case study reads like an article: one centred reading column for the title, links,
// facts and story, with the gallery allowed to run a little wider.
function CaseStudyPage({ design }) {
    const { facts = [], sections = [], links = [] } = design.caseStudy
    const summary = [].concat(design.longDescription).join(" ")

    return (
        <article className="case-study w-full max-w-5xl mx-auto px-5 md:px-10 pt-10 md:pt-8 pb-24 text-start">
            <header className="case-study-column text-center">
                <h1 className="case-study-title">{design.title}</h1>
                <p className="case-study-lede">{summary}</p>
            </header>

            <div className="mt-8 md:mt-5">
                <Gallery
                    images={design.images}
                    title={design.title}
                    className="w-full h-[min(45vh,340px)] md:h-[min(56vh,500px)]"
                />
            </div>

            <div className="case-study-column">
                {links.length > 0 && <CaseStudyLinks links={links} className="mt-8" />}

                {facts.length > 0 && (
                    <dl className="case-study-facts">
                        {facts.map((fact) => (
                            <div key={fact.label}>
                                <dt>{fact.label}</dt>
                                <dd>{fact.value}</dd>
                            </div>
                        ))}
                    </dl>
                )}

                <div className="case-study-story">
                    {sections.map((section) => (
                        <section key={section.title}>
                            <h2>{section.title}</h2>
                            {section.paragraphs.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                            {/* Optional link to another page on the site, e.g. a related case study. */}
                            {section.link && (
                                <p><Link className="case-study-inline-link" to={section.link.to}>{section.link.label}</Link></p>
                            )}
                            {section.image && (
                                <img
                                    src={section.image}
                                    alt={section.imageAlt || design.title}
                                    loading="lazy"
                                    decoding="async"
                                />
                            )}
                        </section>
                    ))}
                </div>

                {/* The top links have scrolled away by the end, so offer them again. */}
                {links.length > 0 && <CaseStudyLinks links={links} className="mt-14" />}
            </div>
        </article>
    )
}

// Live site first: the first link is the filled button, the rest are outlined.
function CaseStudyLinks({ links, className = "" }) {
    return (
        <div className={`case-study-links ${className}`}>
            {links.map((link, index) => (
                <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={index === 0 ? "case-study-link-primary" : "case-study-link-secondary"}
                >
                    {link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                </a>
            ))}
        </div>
    )
}

function Gallery({ images, title, className = "" }) {
    // One image needs no carousel: show it at its natural shape, capped in height.
    if (images.length === 1) {
        return (
            <img
                src={images[0]}
                alt={title}
                loading="eager"
                className="block mx-auto max-w-full max-h-[min(56vh,500px)] object-contain rounded-xl"
            />
        )
    }

    const reduceMotion = prefersReducedMotion()

    return (
        <Swiper
            modules={[Autoplay, EffectCoverflow, Navigation, Pagination]}
            autoplay={reduceMotion ? false : { delay: 2500, disableOnInteraction: false }}
            speed={reduceMotion ? 0 : 1200}
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            slidesPerView="auto"
            loop={true}
            coverflowEffect={{
                depth: 100,
                modifier: 0.5,
                rotate: 0,
                scale: 0.7,
                slideShadows: false,
            }}
            pagination={{
                clickable: true,
                bulletActiveClass: "swiper-pagination-bullet-active scale-125",
                bulletClass: "swiper-pagination-bullet",
            }}
            className={`bg-[#ffffff1b] md:bg-[#7052db00] rounded-xl ${className}`}
        >
            {images.map((image, index) => (
                <SwiperSlide
                    key={index}
                    className="relative w-full h-full transition-all duration-500"
                >
                    <img
                        src={image}
                        loading={index === 0 ? "eager" : "lazy"}
                        decoding="async"
                        alt={title}
                        className="m-5 max-w-full h-full object-contain"
                    />
                </SwiperSlide>
            ))}
        </Swiper>
    )
}

export default DesignDetails
