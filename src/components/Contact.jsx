import { useRef, useState } from 'react';
import '../styles/Contact.css'
import Socials from './Socials';

const contacts = [
    { id: "email", label: "Email", handle: "tarikabirch@gmail.com", cta: "Send Email", href: "mailto:tarikabirch@gmail.com" },
    { id: "linkedin", label: "LinkedIn", handle: "tarika-birch", cta: "Let's Connect", href: "https://www.linkedin.com/in/tarika-birch/", external: true },
    { id: "github", label: "GitHub", handle: "taigati", cta: "View GitHub", href: "https://github.com/taigati", external: true },
    { id: "medium", label: "Medium", handle: "tarikabirch", cta: "Read Blog", href: "https://medium.com/@tarikabirch", external: true },
    { id: "youtube", label: "YouTube", handle: "Technically Ti", cta: "Subscribe", href: "https://www.youtube.com/channel/UCuUPNYwnqCY2eSfPmztEsng?sub_confirmation=1", external: true },
];

function Contact() {
    const [selectedId, setSelectedId] = useState(contacts[0].id);
    const tabRefs = useRef([]);

    const selectTab = (index) => {
        setSelectedId(contacts[index].id);
        tabRefs.current[index].focus();
    };

    const handleKeyDown = (event, index) => {
        const last = contacts.length - 1;
        const nextIndex = {
            ArrowDown: index === last ? 0 : index + 1,
            ArrowUp: index === 0 ? last : index - 1,
            Home: 0,
            End: last,
        }[event.key];

        if (nextIndex === undefined) return;
        event.preventDefault();
        selectTab(nextIndex);
    };

    return (
        <section className="min-h-[90vh] flex flex-col justify-center items-center">
            <h1 className="text-3xl md:text-4xl">Let's Build Together!</h1>
            <div className="contact-browser h-full mt-5">
                <div className="contact-browser-header flex items-center p-5 ">
                    <div className='flex p-2'>
                        <div className='rounded-full bg-red-600 w-3 h-3 mr-3'></div>
                        <div className='rounded-full bg-yellow-600 w-3 h-3 mr-3'></div>
                        <div className='rounded-full bg-green-600 w-3 h-3 mr-3'></div>
                    </div>
                </div>

                <div className="flex h-5/6">
                    <div className="contact-browser-menu w-1/3 ">
                        <div className='flex flex-col h-full' role="tablist" aria-label="Contact methods" aria-orientation="vertical">
                            {contacts.map((contact, index) => {
                                const selected = contact.id === selectedId;
                                return (
                                    <button
                                        key={contact.id}
                                        ref={(element) => { tabRefs.current[index] = element; }}
                                        id={`tab-${contact.id}`}
                                        className={`menu-button h-1/5${index === contacts.length - 1 ? ' rounded-bl-3xl' : ''}`}
                                        role="tab"
                                        aria-selected={selected}
                                        aria-controls={`panel-${contact.id}`}
                                        tabIndex={selected ? 0 : -1}
                                        onClick={() => setSelectedId(contact.id)}
                                        onKeyDown={(event) => handleKeyDown(event, index)}
                                    >
                                        {contact.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="contact-browser-content flex flex-col w-2/3">
                        <div className='w-full h-full flex flex-col items-center'>
                            {contacts.map((contact) => (
                                <div
                                    key={contact.id}
                                    id={`panel-${contact.id}`}
                                    role="tabpanel"
                                    aria-labelledby={`tab-${contact.id}`}
                                    hidden={contact.id !== selectedId}
                                >
                                    <div className={`animation flex flex-col items-center${contact.id === "youtube" ? ' opacity-70' : ''}`}>
                                        <img src={`assets/contact-animations/${contact.id}.webp`} alt="" width={200} height={200} />
                                    </div>
                                    <p>{contact.handle}</p>
                                    <div className="button flex flex-col items-center">
                                        <a
                                            id={`${contact.id}-button`}
                                            className="rounded-3xl mt-5 mb-10 px-6 py-1 flex gap-2 items-center hover:scale-105 ease-in"
                                            href={contact.href}
                                            {...(contact.external && { target: "_blank", rel: "noopener noreferrer" })}
                                        >
                                            {contact.cta}
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className='resume-button-container mt-8 mb-2 md:my-2 flex flex-col items-center gap-2'>
                <a className="text-lg resume-button rounded mt-5 px-6 py-1 flex gap-2 items-center hover:scale-105 ease-in"
                    download="Tarika_Birch-Resume.pdf" href="assets/Tarika_Birch-Resume.pdf">
                    <i className="fa-regular fa-circle-down mr-1"></i>
                    <p>Resume</p>
                </a>
            </div>

            <div className="contact-socials">
                <Socials />
            </div>
        </section>
    )
}

export default Contact
