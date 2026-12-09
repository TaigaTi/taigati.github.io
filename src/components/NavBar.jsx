import { Link } from "react-router-dom"
import { Drawer, useMediaQuery } from "@mui/material"
import { useState } from "react"
import { Box } from '@mui/material'
import '../styles/NavBar.css'

function NavBar(path) {
    const [open, setOpen] = useState(false)
    const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

    function checkActiveLink(linkPath) {
        const current = path['path']
        // Highlight Work on a case study page too (/work/9).
        return linkPath === '/' ? current === '/' : current === linkPath || current.startsWith(linkPath + '/')
    }

    const links = [
        {
            id: 1,
            url: '/',
            text: 'Home',
            icon: 'fa-home',
        },
        {
            id: 3,
            url: '/work',
            text: 'My Work',
            icon: 'fa-briefcase',
        },
        {
            id: 6,
            url: '/awards',
            text: 'Awards',
            icon: 'fa-award',
        },
        {
            id: 5,
            url: '/contact',
            text: 'Contact',
            icon: 'fa-envelope',
        }
    ]

    const toggleDrawer = (open) => (event) => {
        setOpen(open)
    };

    // Safari doesn't focus a button on click, and the drawer returns focus to whatever had it when it opened.
    function openDrawer(event) {
        event.currentTarget.focus()
        setOpen(true)
    }

    // HashRouter would treat "#main" as a route, so move focus instead of following the link.
    function skipToMain(event) {
        event.preventDefault()
        document.getElementById('main').focus()
    }

    return (
        <nav className="flex justify-between items-center p-4 mx-4">
            <a href="#main" onClick={skipToMain}
                className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded focus:bg-[#24083d]">
                Skip to content
            </a>
            <Link to="/" className="hover:text-[#d4c3eb] ease-in-out duration-300"
                onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })}>
                Tarika Birch
            </Link>
            <ul className="hidden md:flex gap-6">
                {links.map((link) => {
                    return (
                        <li key={link.id} className={checkActiveLink(link.url) ? 'active w-[80px]' : 'w-[80px]'}>
                            <Link className="hover:text-[#d4c3eb] ease-in-out duration-300" to={link.url}
                                aria-current={checkActiveLink(link.url) ? 'page' : undefined}>{link.text}</Link>
                        </li>
                    )
                })}
            </ul>

            <div className="md:hidden">
                <button onClick={openDrawer} aria-label="Open menu" aria-expanded={open} aria-controls="drawer">
                    <i className="fa-solid fa-bars" aria-hidden="true"></i>
                </button>
                <Drawer open={open} onClose={toggleDrawer(false)} transitionDuration={reduceMotion ? 0 : undefined}
                    PaperProps={{ role: 'dialog', 'aria-modal': true, 'aria-label': 'Menu' }}>
                    <Box id="drawer"
                        className="flex flex-col items-center justify-between w-[300px] p-8">
                        <div className="w-full">
                            <div className="pb-6 flex flex-col items-start">
                                <div className="flex w-full items-center justify-between gap-2">
                                    <div className="flex items-center gap-4">
                                        <img src="technicallyti-thumb.webp" alt="" width={50} height={50} className="rounded-full pb-1" />
                                        <div>
                                            <p className="text-xl">Tarika Birch</p>
                                            <p className="text-sm opacity-60">Software Engineer</p>
                                        </div>
                                    </div>
                                    <button type="button" id="drawer-close" className="-mr-3" onClick={toggleDrawer(false)} aria-label="Close menu">
                                        <i className="fa-solid fa-xmark" aria-hidden="true"></i>
                                    </button>
                                </div>
                                <div id="drawer-divider"></div>
                            </div>
                            <div className="flex w-full flex-col gap-9 px-2">
                                {links.map((link) => {
                                    return (
                                        <Link key={link.id} className="flex gap-4 items-center"
                                            to={link.url}
                                            onClick={toggleDrawer(false)}
                                            aria-current={checkActiveLink(link.url) ? 'page' : undefined}>
                                            <i className={link.icon + ' fa-solid'} aria-hidden="true"></i>
                                            {link.text}
                                        </Link>
                                    )
                                })}
                            </div>
                        </div>
                        <img src="software-engineer.png" alt="" width={200} height={28} />
                    </Box>
                </Drawer>
            </div>
        </nav>
    )
}

export default NavBar

