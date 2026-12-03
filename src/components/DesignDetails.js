import { useRef, useState } from "react"
import { Link } from "react-router-dom"
import work from "../data/work"
import Error from "./Error"
import ImageLightbox from "./ImageLightbox"
import "../styles/DesignCard.css"
import "../styles/DesignDetails.css"
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, EffectCoverflow, Keyboard } from "swiper/modules";
import "swiper/css";

const prefersReducedMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

function DesignDetails() {
    const id = parseInt(window.location.href.split("/").pop())
    const design = work.find((item) => item.id === id)

    if (!design) {
        return <Error />
    }

    if (design.caseStudy || design.type === "project") {
        return <CaseStudyPage design={design} />
    }

    // Designs without a case study keep the original centred layout.
    return (
        <div className="design-details flex flex-col items-center pt-10 md:pt-0 px-5 md:px-10 min-h-[80vh]">
            <div className="flex flex-col items-center p-5 md:p-8 md:px-10 rounded-xl min-w-[90%]">
                <h1 className="text-3xl">{design.title}</h1>

                <div className="px-3 mt-4 md:mt-2 flex flex-col items-center w-[85vw] md:w-[55vw] mb-10 md:mb-0">
                    <p className="text-center text-sm md:text-md opacity-80 leading-relaxed">{design.longDescription}</p>
                    <div className="design-tags flex justify-center items-center gap-2 mt-4 text-sm flex-wrap">
                        {design.startDate && <span className="opacity-80 mr-1">{formatDates(design)}</span>}
                        {design.tags.map((tag) => <p key={tag}>{tag}</p>)}
                    </div>
                </div>

                {design.links?.length > 0 && <CaseStudyLinks links={design.links} className="mb-8" />}

                <Gallery
                    images={imagesOf(design)}
                    title={design.title}
                    className="w-[90vw]"
                    swiperClassName="h-[50vh] md:h-[70vh]"
                />
            </div>
        </div>
    )
}

// Work without its own images list shows its cover image.
const imagesOf = (item) => item.images ?? [item.image]

// "2024-03" or "2021" -> "March 2024" or "2021".
function formatMonth(date) {
    const [year, month] = date.split("-")
    if (!month) return year
    return new Date(Number(year), Number(month) - 1).toLocaleString("en-GB", { month: "long", year: "numeric" })
}

// "March to July 2024", "June 2024 to January 2025", "June 2025", or "June 2026 to now" while ongoing.
function formatDates({ startDate, endDate }) {
    if (!endDate) return `${formatMonth(startDate)} to now`
    if (startDate === endDate) return formatMonth(startDate)
    const start = formatMonth(startDate)
    const end = formatMonth(endDate)
    const [startMonth, startYear] = start.split(" ")
    if (startYear && startYear === end.split(" ")[1]) return `${startMonth} to ${end}`
    return `${start} to ${end}`
}

// Facts for a project that has no written case study yet. Role and team show once they're filled in.
function projectFacts(project) {
    return [
        project.role && { label: "Role", value: project.role },
        project.startDate && { label: "Timeline", value: formatDates(project) },
        project.tags?.length > 0 && { label: "Tools", value: project.tags.join(", ") },
        project.team && { label: "Team", value: project.team },
    ].filter(Boolean)
}

// A case study reads like an article: one centred reading column for the title, links,
// facts and story, with the gallery allowed to run a little wider.
function CaseStudyPage({ design }) {
    // A project's written case study can add sections without restating its facts and links.
    const { sections = [], facts = projectFacts(design), links = design.links ?? [] } = design.caseStudy ?? {}
    const summary = [].concat(design.longDescription).join(" ")

    return (
        <article className="case-study w-full max-w-5xl mx-auto px-5 md:px-10 pt-10 md:pt-8 pb-24 text-start">
            <header className="case-study-column text-center">
                <h1 className="case-study-title">{design.title}</h1>
                <p className="case-study-lede">{summary}</p>
            </header>

            <div className="mt-8 md:mt-5">
                <Gallery
                    images={imagesOf(design)}
                    title={design.title}
                    className="w-full"
                    swiperClassName="h-[min(45vh,340px)] md:h-[min(56vh,500px)]"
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

                {sections.length > 0 && (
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
                                    <ZoomableImage
                                        src={section.image}
                                        alt={section.imageAlt || design.title}
                                        loading="lazy"
                                    />
                                )}
                            </section>
                        ))}
                    </div>
                )}

                {/* The top links have scrolled away by the end of a story, so offer them again. */}
                {links.length > 0 && sections.length > 0 && <CaseStudyLinks links={links} className="mt-14" />}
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

// A single image that opens full screen, zoomable, when clicked.
function ZoomableImage({ src, alt, loading, className = "", buttonClassName = "" }) {
    const [open, setOpen] = useState(false)

    return (
        <>
            <button
                type="button"
                className={`zoomable ${buttonClassName}`}
                onClick={() => setOpen(true)}
                aria-label={`View larger: ${alt}`}
            >
                <img src={src} alt="" loading={loading} decoding="async" className={className} />
            </button>
            {open && (
                <ImageLightbox
                    images={[{ src, alt }]}
                    index={0}
                    onIndexChange={() => {}}
                    onClose={() => setOpen(false)}
                />
            )}
        </>
    )
}

function Gallery({ images, title, className = "", swiperClassName = "" }) {
    const reduceMotion = prefersReducedMotion()
    const [swiper, setSwiper] = useState(null)
    const [activeIndex, setActiveIndex] = useState(0)
    const [lightboxIndex, setLightboxIndex] = useState(null)
    // Clicking a side slide only brings it to the centre; clicking the centred one opens it.
    const pressedActiveSlide = useRef(false)

    // One image needs no carousel: show it at its natural shape, capped in height.
    if (images.length === 1) {
        return (
            <ZoomableImage
                src={images[0]}
                alt={title}
                loading="eager"
                buttonClassName="mx-auto"
                className="block max-w-full max-h-[min(56vh,500px)] object-contain rounded-xl"
            />
        )
    }

    const alts = images.map((_, index) => `${title} (${index + 1} of ${images.length})`)

    const closeLightbox = () => {
        // Leave the carousel on whichever image was being viewed.
        if (lightboxIndex !== activeIndex) swiper?.slideToLoop(lightboxIndex, 0)
        setLightboxIndex(null)
    }

    return (
        <div
            className={`design-gallery ${className}`}
            role="region"
            aria-roledescription="carousel"
            aria-label={`${title} images`}
        >
            <Swiper
                modules={[A11y, EffectCoverflow, Keyboard]}
                speed={reduceMotion ? 0 : 700}
                effect="coverflow"
                grabCursor={true}
                centeredSlides={true}
                slidesPerView="auto"
                slideToClickedSlide={true}
                loop={true}
                keyboard={{ enabled: true, onlyInViewport: true }}
                a11y={{ slideLabelMessage: "Image {{index}} of {{slidesLength}}" }}
                coverflowEffect={{
                    depth: 100,
                    modifier: 0.5,
                    rotate: 0,
                    scale: 0.7,
                    slideShadows: false,
                }}
                onSwiper={setSwiper}
                onSlideChange={(s) => setActiveIndex(s.realIndex)}
                className={`bg-[#ffffff1b] md:bg-[#7052db00] rounded-xl ${swiperClassName}`}
            >
                {images.map((image, index) => (
                    <SwiperSlide
                        key={index}
                        className="relative w-full h-full transition-all duration-500"
                    >
                        <button
                            type="button"
                            className="zoomable md:m-5 h-full max-w-full"
                            aria-label={`View larger: ${alts[index]}`}
                            onPointerDown={(event) => {
                                pressedActiveSlide.current = event.currentTarget
                                    .closest(".swiper-slide")
                                    ?.classList.contains("swiper-slide-active")
                            }}
                            onClick={(event) => {
                                // detail is 0 for keyboard activation, which always opens.
                                if (event.detail === 0 || pressedActiveSlide.current) {
                                    setLightboxIndex(index)
                                }
                            }}
                        >
                            <img
                                src={image}
                                loading={index === 0 ? "eager" : "lazy"}
                                decoding="async"
                                alt=""
                                className="max-w-full h-full object-contain"
                            />
                        </button>
                    </SwiperSlide>
                ))}
            </Swiper>

            <div className="gallery-controls">
                <button
                    type="button"
                    className="gallery-button"
                    onClick={() => swiper?.slidePrev()}
                    aria-label="Previous image"
                >
                    <i className="fa-solid fa-chevron-left" aria-hidden="true"></i>
                </button>

                <div className="gallery-dots">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            type="button"
                            className="gallery-dot"
                            onClick={() => swiper?.slideToLoop(index)}
                            aria-label={`Show image ${index + 1} of ${images.length}`}
                            aria-current={index === activeIndex ? "true" : undefined}
                        >
                            <span aria-hidden="true"></span>
                        </button>
                    ))}
                </div>

                <button
                    type="button"
                    className="gallery-button"
                    onClick={() => swiper?.slideNext()}
                    aria-label="Next image"
                >
                    <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
                </button>

            </div>

            {lightboxIndex !== null && (
                <ImageLightbox
                    images={images.map((src, index) => ({ src, alt: alts[index] }))}
                    index={lightboxIndex}
                    onIndexChange={setLightboxIndex}
                    onClose={closeLightbox}
                />
            )}
        </div>
    )
}

export default DesignDetails
