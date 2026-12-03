import { Link } from 'react-router-dom'
import '../styles/DesignCard.css'

// A card for a piece of work. Case studies and designs open their own page; projects open their first link in a new tab.
function WorkCard({ item }) {
    const content = (
        <>
            <img className="design-image h-1/2" loading="lazy" decoding="async" src={item.image} alt="" />
            <div className='design-info h-1/2 container p-6 pt-4 pb-8 flex flex-col justify-evenly'>
                <div className="design-text pb-1">
                    <h2 className="text-lg mb-2">{item.title}</h2>
                    <p className="text-sm opacity-80">{item.shortDescription}</p>
                </div>
                <div className="design-tags flex gap-2 mt-3 text-sm flex-wrap">
                    {item.tags.map((tag) => <p key={tag}>{tag}</p>)}
                </div>
            </div>
        </>
    )

    if (item.type !== "project") {
        return <Link className="design-card container text-start" to={`/work/${item.id}`}>{content}</Link>
    }
    return (
        <a className="design-card container text-start" href={item.links[0].url} target="_blank" rel="noopener noreferrer">
            {content}
            <span className="sr-only"> (opens in a new tab)</span>
        </a>
    )
}

export default WorkCard
