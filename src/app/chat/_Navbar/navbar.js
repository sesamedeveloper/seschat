'use client';
import { useState } from 'react';
import Link from 'next/link';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar">
      <div className="logo">Sesame Bot</div>
      <div className="menu-toggle" onClick={toggleMenu}>
        ☰
      </div>
      <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
        <Link href="/">Home</Link>
        <Link href="/chat">Chat</Link>
      </div>
    </nav>
  );
};

export default Navbar;
