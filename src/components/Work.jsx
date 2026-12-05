import { useSearchParams } from 'react-router-dom'
import work from '../data/work'
import WorkCard from './WorkCard'

const filters = [
    { value: "all", label: "All" },
    { value: "case-studies", label: "Case studies" },
    { value: "engineering", label: "Engineering" },
    { value: "design", label: "Design" },
]

function matches(item, filter) {
    if (filter === "case-studies") return item.type === "case-study"
    if (filter === "engineering") return item.categories.includes("Engineering")
    if (filter === "design") return item.categories.includes("Design")
    return true
}

function Work() {
    const [searchParams, setSearchParams] = useSearchParams()
    const requested = searchParams.get("filter")
    const filter = filters.some((f) => f.value === requested) ? requested : "all"
    const items = work.filter((item) => matches(item, filter))

    function choose(value) {
        setSearchParams(value === "all" ? {} : { filter: value }, { replace: true })
    }

    return (
        <div className="projects flex flex-col items-center pb-10 sm:p-10 min-h-[100vh]">
            <div className="pb-2 px-6 text-center">
                <h1 className="text-3xl md:text-5xl pt-10">My Work</h1>
                <p className="py-3 opacity-70">Case studies, engineering projects and design work.</p>
            </div>

            <div className="flex flex-wrap justify-center gap-2 px-6 pt-2" role="group" aria-label="Filter my work">
                {filters.map((f) => (
                    <button
                        key={f.value}
                        type="button"
                        aria-pressed={filter === f.value}
                        onClick={() => choose(f.value)}
                        className={`px-4 py-2 rounded-full text-sm transition-colors ${filter === f.value ? "bg-[#7052db] text-white" : "bg-white/10 hover:bg-white/20"}`}
                    >
                        {f.label}
                    </button>
                ))}
            </div>

            <p className="sr-only" aria-live="polite">{items.length} items shown</p>

            <div className="projects-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-12 pt-8">
                {items.map((item) => <WorkCard key={item.id} item={item} />)}
            </div>
        </div>
    )
}

export default Work
