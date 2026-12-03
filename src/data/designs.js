const designs = [
    {
        id: 9,
        title: "GovBB Design System",
        shortDescription: "Documentation site and AI accessibility tools for the Government of Barbados design system",
        longDescription: ["The documentation site and AI accessibility tools for the design system behind Government of Barbados digital services."],
        cardImage: "assets/designs/govbb-design-system/govbb-design-system.webp",
        images: [
            "assets/designs/govbb-design-system/govbb-design-system.webp",
            "assets/designs/govbb-design-system/govbb-design-system-date-input.webp",
            "assets/designs/govbb-design-system/govbb-design-system-components.webp",
            "assets/designs/govbb-design-system/govbb-design-system-ai-skills.webp",
            "assets/designs/govbb-design-system/govbb-design-system-mobile.webp",
        ],
        prototype: "",
        tags: ["Design Systems", "Accessibility", "Astro"],
        caseStudy: {
            facts: [
                { label: "Role", value: "Frontend developer" },
                { label: "Timeline", value: "June 2026 to now" },
                { label: "Tools", value: "Astro, CSS, React, Storybook, Playwright, axe-core" },
                { label: "Team", value: "GovTech Barbados design system team" },
            ],
            sections: [
                {
                    title: "The problem",
                    paragraphs: [
                        "The GovBB Design System already had a documentation site, built in Storybook by the team. But the design system was growing and changing quickly, and the docs needed room to grow with it.",
                        "Teams across government needed one place where a designer or developer could see each component working, copy the code and understand when to use it.",
                    ],
                },
                {
                    title: "Rebuilding the documentation site",
                    paragraphs: [
                        "We rebuilt the documentation as a bespoke Astro site, and I set up the new site. Storybook stayed on as a companion for anyone who wants to try the React components, and we recorded the decision in the repo so the team could see why.",
                        "Every component page has a live preview with HTML and React code tabs, links to the source and a Markdown version for AI tools. I also added site-wide search with Pagefind, so people can jump straight to what they need.",
                    ],
                    image: "assets/designs/govbb-design-system/govbb-design-system-date-input.webp",
                    imageAlt: "The date input page, with a live preview of the day, month and year fields, Preview and Code tabs, and usage guidance below",
                },
                {
                    title: "Making accessibility checks part of the work",
                    paragraphs: [
                        "Our target is WCAG 2.2 AA. I wrote the accessibility page that states it, then built two AI skills that hold AI-assisted work to the same standard: one reviews pages against WCAG 2.2 AA, and one checks that new interfaces use the design system properly.",
                        "The accessibility review runs real browser checks with Playwright and axe-core, and keeps verified findings separate from judgement calls that need a person. My first version summarised each criterion by hand, and some summaries drifted from the standard. I changed it to build its checklist from the WCAG specification itself, so it stays correct when the standard changes.",
                        "To trust the skills, I built a small evaluation harness that grades their output. It caught one of its own bugs early: the grader was passing checks it had never run.",
                    ],
                    image: "assets/designs/govbb-design-system/govbb-design-system-accessibility-review.webp",
                    imageAlt: "The accessibility review skill page, showing its status, what it needs to run and when to use it",
                },
                {
                    title: "Outcome",
                    paragraphs: [
                        "The design system is live at design-system.service.alpha.gov.bb and documents 34 components, along with patterns and templates. Teams install the AI skills with one command and use them on their own services.",
                        "I still work on the components themselves, most recently a filter component and fixes for mobile, like opening the numeric keypad on number fields and keeping controls usable at 320 pixels wide.",
                    ],
                },
            ],
            links: [
                { label: "View live site", url: "https://design-system.service.alpha.gov.bb/" },
                { label: "View source on GitHub", url: "https://github.com/govtech-bb/govbb-design-system" },
            ],
        },
    },
    {
        id: 10,
        title: "Gov.bb Forms",
        shortDescription: "A design adapter for government forms, and a Chrome extension that fills test forms in seconds",
        longDescription: ["A design adapter that let government forms render in any design system, and the testing tool I built to check it."],
        cardImage: "assets/designs/govbb-forms/govbb-forms-hairdresser-licence.webp",
        images: [
            "assets/designs/govbb-forms/govbb-forms-hairdresser-licence.webp",
            "assets/designs/govbb-forms/govbb-forms-environmental-health.webp",
            "assets/designs/govbb-forms/govbb-forms.webp",
        ],
        prototype: "",
        tags: ["TypeScript", "CSS", "Chrome Extension"],
        caseStudy: {
            facts: [
                { label: "Role", value: "Frontend developer" },
                { label: "Timeline", value: "April to June 2026" },
                { label: "Tools", value: "TypeScript, React, CSS Modules, Vite, Vitest" },
                { label: "Team", value: "GovTech forms team. Form Filler was a solo project." },
            ],
            sections: [
                {
                    title: "The problem",
                    paragraphs: [
                        "Gov.bb turns form definitions into online public service forms. Every form was tied to one visual design. The plan was to package the platform as a digital public good that other governments and agencies could reuse, but an agency with its own design system would have had to rebuild every form to match it.",
                    ],
                },
                {
                    title: "The design adapter",
                    paragraphs: [
                        "My team wanted to fix that and I was responsible for separating what a form does from how it looks. I changed the renderer so that it outputs clean HTML with a stable hook on every part of a form. Each design system is then a single CSS module that styles those hooks, and an environment setting picks which one to use.",
                        "I set it up with three: one for the GovBB design system using tokens from our design library, a basic starter system, and a template with commented placeholders. I also documented the exact HTML each field type produces, so that a designer could style a form without reading the renderer code.",
                    ],
                },
                {
                    title: "Form Filler",
                    paragraphs: [
                        "Testing by hand took 3 to 5 minutes per page, and I needed to check every form after each change. So I built Form Filler, a Chrome extension that fills a whole form in 10 to 30 seconds per page.",
                        "It reads each field's label and generates realistic Barbadian data, like 1-246 phone numbers, BB postcodes and national ID numbers. It handles split day, month and year date fields, and reuses the same email for confirm email fields. A test validation mode fills fields with data that should fail, one rule at a time, so you can check every error message.",
                        "My first version used AI for fields it didn't recognise. It rarely helped, and a key bundled in the extension could be pulled out by anyone who installed it. I removed it and kept everything local. I also limited it to gov.bb sites, and made phone numbers pass the same validator the forms use, not just look right.",
                    ],
                    image: "assets/designs/govbb-forms/govbb-forms-hairdresser-licence.webp",
                    imageAlt: "The first page of the live hairdresser licence form on forms.alpha.gov.bb, asking for name, national ID number and address",
                },
                {
                    title: "Outcome",
                    paragraphs: [
                        "The adapter worked, but it was shelved when the team stopped prioritising the digital public good direction and settled on one design system. It could still be useful if that work is picked back up.",
                        "Form Filler outlived it. The team still uses it for testing and stakeholder demos, and it has made both much faster. While testing the forms I also raised test coverage of the forms and backend services to about 95%, with minimum thresholds in CI so that coverage can't quietly slip.",
                    ],
                },
            ],
            links: [
                { label: "View Form Filler on GitHub", url: "https://github.com/govtech-bb/Form-Filler" },
                { label: "Read the adapter docs", url: "https://github.com/govtech-bb/gov-bb/blob/9e05298dd7212b6a067fb587e740087fd9e5a6e5/apps/forms/docs/DesignSystem.md" },
            ],
        },
    },
    {
        id: 1,
        title: "JobWize",
        shortDescription: "A dynamic job application tracker designed to streamline career journey management",
        longDescription: [
            "A dynamic job application tracker designed to streamline career journey management."],
        cardImage: "assets/designs/jobwize/jobwize.webp",
        headerImage: "assets/designs/jobwize/jobwize-header.webp",
        images: [
            "assets/designs/jobwize/jobwize.webp",
            "assets/designs/jobwize/jobwize-login.webp",
            "assets/designs/jobwize/jobwize-dashboard.webp",
            "assets/designs/jobwize/jobwize-applications.webp",
            "assets/designs/jobwize/jobwize-profile.webp",
            "assets/designs/jobwize/jobwize-analytics.webp",
        ],
        prototype: "",
        tags: ["Figma", "Mobile Design",],
    },
    {
        id: 2,
        title: "Pellucid Web",
        shortDescription: "Designed & developed the company website for Pellucid IT",
        longDescription: [
            "Designed and developed the company website for Pellucid IT."],
        cardImage: "assets/designs/pellucid/pellucid.webp",
        headerImage: "assets/designs/pellucid/pellucid-header.webp",
        images: [
            "assets/designs/pellucid/pellucid-header.webp",
            "assets/designs/pellucid/pellucid-services-home.webp",
            "assets/designs/pellucid/pellucid-proposition.webp",
            "assets/designs/pellucid/pellucid-es.webp",
            "assets/designs/pellucid/pellucid-portfolio.webp",
            "assets/designs/pellucid/pellucid-contact-us.webp",
        ],
        prototype: "",
        tags: ["Canva", "Photoshop", "Web Design"],
    }, {
        id: 3,
        title: "FST Handbooks",
        shortDescription: "Handbooks for the Faculty of Science & Technology",
        longDescription: [
            "This project involved the creation of three distinct and visually appealing covers for the Faculty of Science & Technology (FST) at the University of the West Indies, Cave Hill Campus."
        ],
        cardImage: "assets/designs/fst-handbooks/fst-handbooks.webp",
        headerImage: "assets/designs/fst-handbooks/fst-handbooks-header.webp",
        images: [
            "assets/designs/fst-handbooks/fst-handbooks.webp",
            "assets/designs/fst-handbooks/fst-handbooks-postgraduate.webp",
            "assets/designs/fst-handbooks/fst-handbooks-rig.webp",
            "assets/designs/fst-handbooks/fst-handbooks-undergraduate.webp",
        ],
        prototype: "",
        tags: ["Canva", "Graphic Design", "Handbooks"],
    }, {
        id: 4,
        title: "Recall Rumble",
        shortDescription: "Engaging memory matching game designed to test your recall abilities!",
        longDescription: [
            "Recall Rumble is an engaging memory matching game designed to test your recall abilities! Challenge yourself and see how well you can match your cards."],
        cardImage: "assets/designs/recall-rumble/recall-rumble.webp",
        images: [
            "assets/designs/recall-rumble/recall-rumble.webp",
            "assets/designs/recall-rumble/recall-rumble-web.webp",
            "assets/designs/recall-rumble/recall-rumble-mobile.webp",
            "assets/designs/recall-rumble/recall-rumble-qr.webp",
        ],
        prototype: "",
        tags: ["Canva", "Procreate"],
    }, {
        id: 5,
        title: "Querencia Studios",
        shortDescription: "Branding, marketing materials and video editing for Querencia Studios",
        longDescription: [
            "Branding, marketing materials and video editing for Querencia Studios."],
        cardImage: "assets/designs/querencia-studios/querencia-studios.webp",
        images: [
            "assets/designs/querencia-studios/querencia-studios.webp",
            "assets/designs/querencia-studios/querencia-business-card-front.webp",
            "assets/designs/querencia-studios/querencia-studios-pricelist.webp",
            "assets/designs/querencia-studios/querencia-studios-price-increase-memo.webp",
            "assets/designs/querencia-studios/querencia-studios-qr-code.webp",
        ],
        prototype: "",
        tags: ["Canva", "Photoshop", "Davinci Resolve"],
    }, {
        id: 6,
        title: "CSS - UWI (FST)",
        shortDescription: "Branding and marketing materials for Computer Science Society",
        longDescription: [
            "Branding and marketing materials for Computer Science Society, Faculty of Science and Technology at the University of the West Indies, Cave Hill."],
        cardImage: "assets/designs/css/css.webp",
        images: [
            "assets/designs/css/css-qr-code.webp",
            "assets/designs/css/css-agm-poster.webp",
            "assets/designs/css/css-interview-prep.webp",
            "assets/designs/css/css-turtles.webp",
            "assets/designs/css/ieee-qr-code.webp",
        ],
        prototype: "",
        tags: ["Canva"],
    }, {
        id: 7,
        title: "The Document Place",
        shortDescription: "Branding and marketing materials for The Document Place",
        longDescription: [
            "Branding and marketing materials for The Document Place."],
        cardImage: "assets/designs/tdp/tdp.webp",
        images: [
            "assets/designs/tdp/tdp-business-card-back.webp",
            "assets/designs/tdp/tdp-business-card.webp",
            "assets/designs/tdp/tdp-business-card-ad.webp",
            "assets/designs/tdp/tdp-business-card-mockup.webp",
            "assets/designs/tdp/tdp-passport-visa-poster.webp",
        ],
        prototype: "",
        tags: ["Canva", "Photoshop", "Illustrator"],
    },
    {
        id: 8,
        title: "Academic Link-Edu",
        shortDescription: "Logo creation, branding and marketing materials for Academic Link-Edu",
        longDescription: [
            "Logo creation, branding and marketing materials for Academic Link-Edu."],
        cardImage: "assets/designs/alu/alu.webp",
        images: [
            "assets/designs/alu/alu.webp",
            "assets/designs/alu/academic-link-edu-logo-vision-board.webp",],
        prototype: "",
        tags: ["Canva", "Photoshop"],
    }

];

export default designs;
