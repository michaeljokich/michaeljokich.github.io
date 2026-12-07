import { useState } from 'react';
import useActiveSection from '../hooks/useActiveSection';
import './Navbar.css';

// Defined outside the component so the hook gets the same array every render
const SECTION_IDS = ['about', 'skills', 'projects', 'experience', 'education', 'contact'];

const links = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
];

function Navbar(){
    const [open, setOpen] = useState(false);
    const activeId = useActiveSection(SECTION_IDS);

    return(
        <nav id="navbar" aria-label="Main">
            <button
                type="button"
                className="navbar-toggle"
                aria-expanded={open}
                aria-controls="navbar-links"
                aria-label={open ? 'Close menu' : 'Open menu'}
                onClick={() => setOpen((o) => !o)}
            >
                <span className="navbar-toggle-bar" />
                <span className="navbar-toggle-bar" />
                <span className="navbar-toggle-bar" />
            </button>
            <ul id="navbar-links" className={open ? 'navbar-links open' : 'navbar-links'}>
                {links.map((link) => (
                    <li key={link.id}>
                        <a
                            href={`#${link.id}`}
                            aria-current={activeId === link.id ? 'true' : undefined}
                            onClick={() => setOpen(false)}
                        >
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default Navbar;
