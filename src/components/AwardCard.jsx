import { useState } from 'react'
import { Dialog } from '@mui/material'
import '../styles/AwardCard.css'
import awards from '../data/awards'

// Issuer logos for awards and certificates; anything not listed falls back to the generic icon.
const ISSUER_LOGOS = {
    "California Institute of the Arts": "assets/issuers/calarts.webp",
    "Coursera": "assets/issuers/coursera.webp",
    "Google": "assets/issuers/google.webp",
    "Info-Tech Academy": "assets/issuers/infotech.webp",
    "Scrimba": "assets/issuers/scrimba.webp",
    "SoloLearn": "assets/issuers/sololearn.webp",
    "Udemy": "assets/issuers/udemy.webp",
    "FST, UWI": "assets/logos/uwi.webp",
    "Microsoft UK and UWI": "assets/issuers/microsoft.webp",
    "National Independence Festival of Creative Arts": "assets/issuers/ncf.webp",
    "Zindi": "assets/issuers/zindi.webp",
}

function AwardCard({ id }) {
    const [open, setOpen] = useState(false)
    const award = awards.find(award => award.id === id)
    const isCertificate = award.type === "certificate"
    const [logoFailed, setLogoFailed] = useState(false)
    const issuerLogo = ISSUER_LOGOS[award.issuer]

    const content = (
        <>
            {issuerLogo && !logoFailed
                ? <img loading="lazy" src={issuerLogo} alt="" className='award-issuer-logo' onError={() => setLogoFailed(true)} />
                : <img loading="lazy" src={isCertificate ? "assets/certificate.png" : "assets/award.png"} alt="" className='w-20 h-20' />}
            <div className="award-info text-center md:text-start w-full">
                <h3 className="lg:text-lg">{award.title}</h3>
                <p className="opacity-60">{award.issuer}</p>
                {award.issued && <p className="opacity-60 text-sm">Issued: {award.issued}</p>}
                {(award.image || award.url) && (
                    <p className="award-action text-sm mt-2">
                        {award.image ? 'View certificate' : 'Verify'}
                        <i className={`fa-solid ${award.image ? 'fa-expand' : 'fa-arrow-up-right-from-square'} ml-2`} aria-hidden="true"></i>
                    </p>
                )}
            </div>
        </>
    )

    const cardClass = "award-card flex flex-col md:flex-row items-center p-6 gap-4 text-start"

    if (award.image) {
        return (
            <>
                <button type="button" className={`${cardClass} award-card-clickable w-full`} onClick={(event) => {
                    // Safari doesn't focus a button on click, and the dialog returns focus to whatever had it when it opened.
                    event.currentTarget.focus()
                    setOpen(true)
                }}>
                    {content}
                </button>
                <Dialog
                    open={open}
                    onClose={() => setOpen(false)}
                    maxWidth="md"
                    fullWidth
                    aria-labelledby={`award-dialog-${award.id}`}
                    PaperProps={{ className: 'award-dialog' }}
                >
                    <div className="flex justify-between items-start gap-4 p-5 pb-3">
                        <div className="text-start">
                            <h2 id={`award-dialog-${award.id}`} className="text-lg">{award.title}</h2>
                            <p className="text-sm opacity-60">{award.issuer}{award.issued && ` · ${award.issued}`}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                            {award.url && (
                                <a href={award.url} target="_blank" rel="noopener noreferrer" className="award-verify-button">
                                    Verify<i className="fa-solid fa-arrow-up-right-from-square ml-2" aria-hidden="true"></i>
                                </a>
                            )}
                            <button type="button" className="award-dialog-close" onClick={() => setOpen(false)} aria-label="Close">
                                <i className="fa-solid fa-xmark" aria-hidden="true"></i>
                            </button>
                        </div>
                    </div>
                    <div className="px-5 pb-5 flex justify-center">
                        <img src={award.image} alt={`${award.title} certificate`} className="award-dialog-image rounded-lg" />
                    </div>
                </Dialog>
            </>
        )
    }

    if (award.url) {
        return (
            <a href={award.url} target="_blank" rel="noopener noreferrer" className={`${cardClass} award-card-clickable`}>
                {content}
            </a>
        )
    }

    return <div className={cardClass}>{content}</div>
}

export default AwardCard
