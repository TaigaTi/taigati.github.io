import { Link } from 'react-router-dom'
import '../styles/DesignCard.css'

// A card on the Work page. Opens the case study or design page, or the live project in a new tab.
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

    if (item.to) {
        return <Link className="design-card container text-start" to={item.to}>{content}</Link>
    }
    return (
        <a className="design-card container text-start" href={item.href} target="_blank" rel="noopener noreferrer">
            {content}
            <span className="sr-only"> (opens in a new tab)</span>
        </a>
    )
}

export default WorkCard
