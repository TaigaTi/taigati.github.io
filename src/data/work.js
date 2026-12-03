import designs from "./designs"
import projects from "./projects"

// One list for the Work page, built from the design and project data.
// Designs open their own page; projects link out to the live site or repo.
// Projects that also have a design entry (same title) are shown once, as the design.
const designTitles = new Set(designs.map((design) => design.title))

const designItems = designs.map((design) => ({
    key: `design-${design.id}`,
    title: design.title,
    shortDescription: design.shortDescription,
    image: design.cardImage,
    // Merge in tags from a matching project, so JobWize shows Figma and React Native.
    tags: [...new Set([...design.tags, ...(projects.find((project) => project.title === design.title)?.tags || [])])].slice(0, 4),
    categories: design.categories || ["Design"],
    isCaseStudy: Boolean(design.caseStudy),
    to: `/work/${design.id}`,
}))

const projectItems = projects
    .filter((project) => !designTitles.has(project.title))
    .map((project) => ({
        key: `project-${project.id}`,
        title: project.title,
        shortDescription: project.shortDescription,
        image: project.image,
        tags: project.tags,
        categories: ["Engineering"],
        isCaseStudy: false,
        href: [].concat(project.link || project.repo)[0],
    }))

const caseStudies = designItems.filter((item) => item.isCaseStudy)
const otherDesigns = designItems.filter((item) => !item.isCaseStudy)

// Case studies lead, then engineering projects, then design-only work.
const work = [...caseStudies, ...projectItems, ...otherDesigns]

export default work
