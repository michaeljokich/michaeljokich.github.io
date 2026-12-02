import { useState } from 'react';
import './Navbar.css';

const links = [
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
];

function Navbar(){
    const [open, setOpen] = useState(false);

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
                        <a href={`#${link.id}`} onClick={() => setOpen(false)}>
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default Navbar;
