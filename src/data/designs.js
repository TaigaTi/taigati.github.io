const designs = [
    {
        id: 9,
        title: "GOV.BB Design System",
        startDate: "2026-06",
        categories: ["Engineering", "Design"],
        shortDescription: "Documentation site and AI accessibility tools for the Government of Barbados design system",
        longDescription: ["The documentation site and AI accessibility tools for the design system behind Government of Barbados digital services."],
        cardImage: "assets/designs/govbb-design-system/govbb-design-system-crest-lightblue.webp",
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
                { label: "Tools", value: "Astro, CSS, React, Playwright, axe-core" },
                { label: "Team", value: "GovTech Barbados design system team" },
            ],
            sections: [
                {
                    title: "The problem",
                    paragraphs: [
                        "The GOV.BB Design System already had a documentation site that the team had built in Storybook. But as the design system grew and changed quickly, the docs needed more room to grow with it.",
                        "Designers and developers across government needed one place to see each component working, copy its code and understand when to use it.",
                    ],
                },
                {
                    title: "Rebuilding the documentation site",
                    paragraphs: [
                        "We wanted the docs to work like the GOV.UK Design System site, with separate sections, live previews next to the code and longer guidance on when to use each component. Storybook couldn't give us that structure, so I set up a new documentation site in Astro and recorded the decision in the repo so that the team could see the reasoning.",
                        "For the first version, I built the live preview with code tabs beneath it and added site-wide search with Pagefind, so that people can jump straight to what they need.",
                    ],
                    image: "assets/designs/govbb-design-system/govbb-design-system-date-input.webp",
                    imageAlt: "The date input page, with a live preview of the day, month and year fields, Preview and Code tabs, and usage guidance below",
                },
                {
                    title: "Making accessibility checks part of the work",
                    paragraphs: [
                        "Our target is WCAG 2.2 AA, set out on the accessibility page I wrote. To hold AI-assisted work to the same standard, I built two AI skills: one reviews pages against WCAG 2.2 AA, and the other checks that new interfaces use the design system properly.",
                        "The accessibility review runs real browser checks with Playwright and axe-core, keeping verified findings separate from judgement calls that need a person. In the first version each criterion was summarised by hand, and some of those summaries drifted from the standard. Building the checklist from the WCAG specification itself fixed that, and it now stays correct when the standard changes.",
                    ],
                    image: "assets/designs/govbb-design-system/govbb-design-system-accessibility-review.webp",
                    imageAlt: "The accessibility review skill page, showing its status, what it needs to run and when to use it",
                },
                {
                    title: "Outcome",
                    paragraphs: [
                        "The design system is live at design-system.service.alpha.gov.bb, and teams can add both AI skills to their own services.",
                        "My work on the components themselves continues, most recently a filter component and mobile fixes like opening the numeric keypad on number fields and keeping controls usable at 320 pixels wide.",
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
        id: 11,
        title: "Form Filler",
        startDate: "2026-05",
        endDate: "2026-06",
        categories: ["Engineering"],
        shortDescription: "A Chrome extension that fills government test forms in seconds",
        longDescription: ["A Chrome extension I built to fill Government of Barbados forms with realistic test data in seconds instead of minutes."],
        cardImage: "assets/designs/form-filler/form-filler-cover.webp",
        images: [
            "assets/designs/form-filler/form-filler-one-click.webp",
            "assets/designs/form-filler/form-filler-test-validation.webp",
            "assets/designs/form-filler/form-filler-popup-filled.webp",
            "assets/designs/form-filler/form-filler-settings.webp",
        ],
        prototype: "",
        tags: ["TypeScript", "Chrome Extension", "Testing"],
        caseStudy: {
            facts: [
                { label: "Role", value: "Developer" },
                { label: "Timeline", value: "May to June 2026" },
                { label: "Tools", value: "TypeScript, Vite, Vitest, Faker" },
                { label: "Team", value: "Solo project, used by the GovTech forms team" },
            ],
            sections: [
                {
                    title: "The problem",
                    paragraphs: [
                        "Testing a government form by hand took 3 to 5 minutes per page. Once the GOV.BB forms renderer was built, every change meant checking forms again, and filling them in by hand didn't scale.",
                    ],
                },
                {
                    title: "How it works",
                    paragraphs: [
                        "Form Filler is a Chrome extension that fills a whole form in 10 to 30 seconds per page, started from a toolbar button or a keyboard shortcut.",
                        "Working from each field's label, it generates realistic Barbadian data such as 1-246 phone numbers, BB postcodes, national ID numbers and NIS numbers. Split day, month and year date fields are handled, confirm email fields reuse the same address, and every value respects the field's length and pattern rules. If a validation error still shows after filling, the extension reads it and corrects the value.",
                    ],
                    image: "assets/designs/form-filler/form-filler-filled.webp",
                    imageAlt: "A sample form after one fill, with a name, a split day, month and year date of birth and an ID number in the Barbados format",
                },
                {
                    title: "Testing the error states",
                    paragraphs: [
                        "Filling a form correctly only tests half of it. Test validation mode fills fields with data that should fail, breaking one rule at a time: wrong format, too short, too long, out of range, then empty. That makes it possible to check every error message a form can show.",
                    ],
                    image: "assets/designs/form-filler/form-filler-test-validation.webp",
                    imageAlt: "Three test validation fills of the same form, breaking a different rule each time: invalid format, below minimum length and above maximum length",
                },
                {
                    title: "Keeping it safe",
                    paragraphs: [
                        "The first version called an AI model for fields it didn't recognise. It rarely helped, and a key bundled in the extension could be pulled out by anyone who installed it, so I removed it. All data is now generated on the device with no network requests.",
                        "The extension only runs on gov.bb sites, and phone numbers have to pass the same validator the forms use instead of just looking right.",
                    ],
                },
                {
                    title: "Outcome",
                    paragraphs: [
                        "The team still uses it for testing and stakeholder demos, and it has made both much faster.",
                    ],
                },
            ],
            links: [
                { label: "View on GitHub", url: "https://github.com/govtech-bb/Form-Filler" },
            ],
        },
    },
    {
        id: 10,
        title: "GOV.BB Forms Design Adapter",
        startDate: "2026-04",
        endDate: "2026-04",
        categories: ["Engineering", "Design"],
        shortDescription: "A design adapter that let government forms render in any design system",
        longDescription: ["A design adapter that let the Government of Barbados forms platform render in any agency's design system."],
        cardImage: "assets/designs/govbb-forms/govbb-design-adapter-crest-lightblue.webp",
        images: [
            "assets/designs/govbb-forms/govbb-forms-food-business-licence.webp",
            "assets/designs/govbb-forms/govbb-forms-environmental-health.webp",
        ],
        prototype: "",
        tags: ["TypeScript", "CSS", "Design Systems"],
        caseStudy: {
            facts: [
                { label: "Role", value: "Frontend developer" },
                { label: "Timeline", value: "April 2026" },
                { label: "Tools", value: "TypeScript, React, CSS Modules" },
                { label: "Team", value: "GovTech forms team" },
            ],
            sections: [
                {
                    title: "The problem",
                    paragraphs: [
                        "GOV.BB turns form definitions into online public service forms. Every form was tied to one visual design. The plan was to package the platform as a digital public good that other governments and agencies could reuse, but an agency with its own design system would have had to rebuild every form to match it.",
                    ],
                },
                {
                    title: "The design adapter",
                    paragraphs: [
                        "My team wanted to fix that and I was responsible for separating what a form does from how it looks. The renderer now outputs clean HTML with a stable hook on every part of a form. Each design system is a single CSS module that styles those hooks, and an environment setting picks which one to use.",
                        "It came with three: one for the GOV.BB Design System using tokens from our design library, a basic starter system, and a template with commented placeholders. Alongside them, I documented the exact HTML each field type produces so that a designer could style a form without reading the renderer code.",
                    ],
                },
                {
                    title: "Outcome",
                    paragraphs: [
                        "The adapter worked, but it was shelved when the team stopped prioritising the digital public good direction. It could still be useful if that work is picked back up.",
                    ],
                },
            ],
            links: [
                { label: "Read the adapter docs", url: "https://github.com/govtech-bb/gov-bb/blob/9e05298dd7212b6a067fb587e740087fd9e5a6e5/apps/forms/docs/DesignSystem.md" },
            ],
        },
    },
    {
        id: 12,
        title: "Battle of the Algorithms",
        startDate: "2025-03",
        endDate: "2025-06",
        categories: ["Engineering", "Design"],
        shortDescription: "A two-week AI coding tournament where developers programmed snakes to battle live",
        longDescription: ["An AI coding tournament I organised, built and hosted, where developers programmed snakes to compete in a live knockout tournament."],
        cardImage: "assets/designs/battle-of-the-algorithms/battle-of-the-algorithms-cover.webp",
        images: [
            "assets/designs/battle-of-the-algorithms/battle-of-the-algorithms.webp",
            "assets/designs/battle-of-the-algorithms/battle-of-the-algorithms-contestants.webp",
            "assets/designs/battle-of-the-algorithms/battle-of-the-algorithms-bracket.webp",
            "assets/designs/battle-of-the-algorithms/battle-of-the-algorithms-winner.webp",
        ],
        prototype: "",
        tags: ["Python", "Pygame", "Game Development"],
        caseStudy: {
            facts: [
                { label: "Role", value: "Organiser, game developer and host" },
                { label: "Timeline", value: "March to June 2025" },
                { label: "Tools", value: "Python, Pygame" },
                { label: "Team", value: "Solo, with 7 competitors" },
            ],
            sections: [
                {
                    title: "The idea",
                    paragraphs: [
                        "Battle of the Algorithms started as a fun challenge to build community around Technically Ti. Developers had two weeks to program an AI snake, and then their snakes faced each other live in a knockout tournament.",
                        "From organising it and building the game to writing the docs and hosting the stream, I ran the whole thing on my own.",
                    ],
                },
                {
                    title: "Building the game",
                    paragraphs: [
                        "The game is built in Pygame. Each snake moves around a grid of random obstacles, collecting apples while avoiding walls, obstacles and the other snake, with three apples on the board at all times. Rounds last five minutes, and a tied score sends the round to Sudden Death, where the board clears and the first snake to reach a single apple wins.",
                        "To put everyone on equal footing, every competitor got the same game and the same controller API, so their code only needed one function that takes in the game state and returns a direction. Along with the competition brief, API docs and algorithm guidelines, I wrote a policy on AI coding tools: they were allowed, as long as you understood and could stand behind every line you submitted.",
                    ],
                },
                {
                    title: "A decision I'm proud of",
                    paragraphs: [
                        "The decision I'm proudest of is how each snake gets its time to think. Every snake's code runs in its own thread, and both receive the same snapshot of the board at the same moment, so neither gains an advantage from moving first. A snake has 50 milliseconds to choose a direction, and if it takes longer it keeps moving the way it was going.",
                        "That kept every match fair and meant a slow or stuck algorithm could never freeze the stream for everyone else.",
                    ],
                    image: "assets/designs/battle-of-the-algorithms/battle-of-the-algorithms-timelimit.webp",
                    imageAlt: "Tournament rules slide: each algorithm must return a valid decision in under 50ms, or the snake continues in the same direction",
                },
                {
                    title: "Tournament night",
                    paragraphs: [
                        "Of the 8 developers I invited, 7 were able to compete on the night. On June 14, 2025, their snakes went head to head in best-of-3 brackets, streamed live on Technically Ti with me running the game and hosting on my own. Thelema took the crown.",
                    ],
                },
            ],
            links: [
                { label: "Watch the live tournament", url: "https://www.youtube.com/watch?v=jBTWFnLSXlM" },
                { label: "View code on GitHub", url: "https://github.com/TaigaTi/Battle-of-the-Algorithms-I" },
            ],
        },
    },
    {
        id: 1,
        title: "JobWize",
        startDate: "2024-03",
        endDate: "2024-07",
        categories: ["Design", "Engineering"],
        links: [
            { label: "View prototype", url: "https://www.figma.com/proto/omHDfhqrWlSvejzwmBXT9n/JobWize?node-id=8-41&node-type=FRAME&t=ixY3A49jXTDsM8BZ-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=8%3A41" },
            { label: "View code on GitHub", url: "https://github.com/TaigaTi/JobWize" },
        ],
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
        startDate: "2024-06",
        endDate: "2025-01",
        categories: ["Design", "Engineering"],
        links: [
            { label: "Visit live site", url: "https://pellucidit.com/" },
        ],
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
        startDate: "2023-07",
        endDate: "2023-08",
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
        startDate: "2024-01",
        endDate: "2024-10",
        categories: ["Design", "Engineering"],
        links: [
            { label: "Play the game", url: "https://taigati.github.io/Recall-Rumble/" },
            { label: "View code on GitHub", url: "https://github.com/TaigaTi/Recall-Rumble" },
        ],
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
        startDate: "2021",
        endDate: "2021",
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
        startDate: "2023-09",
        endDate: "2025-05",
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
        startDate: "2021",
        endDate: "2021",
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
        startDate: "2022-08",
        endDate: "2023-04",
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
