import { Link } from 'react-router-dom'
import '../styles/DesignCard.css'

// A card for a piece of work. Every card opens the work's own page, which carries its external links.
function WorkCard({ item, headingLevel: Heading = 'h2' }) {
    const content = (
        <>
            <img className="design-image h-1/2" loading="lazy" decoding="async" src={item.image} alt="" />
            <div className='design-info h-1/2 container p-6 pt-4 pb-8 flex flex-col justify-evenly'>
                <div className="design-text pb-1">
                    <Heading className="text-lg mb-2">{item.title}</Heading>
                    <p className="text-sm opacity-80">{item.shortDescription}</p>
                </div>
                <div className="design-tags flex gap-2 mt-3 text-sm flex-wrap">
                    {item.tags.map((tag) => <p key={tag}>{tag}</p>)}
                </div>
            </div>
        </>
    )

    return <Link className="design-card container text-start" to={`/work/${item.id}`}>{content}</Link>
}

export default WorkCard
