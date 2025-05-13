import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Instagram, Facebook } from 'lucide-react';
import Logo from '../ui/Logo';

interface HeaderProps {
  scrolled: boolean;
}

const Header = ({ scrolled }: HeaderProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-primary/95 backdrop-blur-sm shadow-md py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <Logo className="h-10 w-auto" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <NavLink to="/" className={({ isActive }) => 
            isActive ? 'nav-link-active' : 'nav-link'
          }>
            Home
          </NavLink>
          <NavLink to="/portfolio" className={({ isActive }) => 
            isActive ? 'nav-link-active' : 'nav-link'
          }>
            Portfolio
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => 
            isActive ? 'nav-link-active' : 'nav-link'
          }>
            About
          </NavLink>
          <NavLink to="/faq" className={({ isActive }) => 
            isActive ? 'nav-link-active' : 'nav-link'
          }>
            FAQ
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => 
            isActive ? 'nav-link-active' : 'nav-link'
          }>
            Contact
          </NavLink>
          <Link to="/booking" className="btn-primary">
            Book Now
          </Link>
        </nav>

        {/* Social Icons - Desktop */}
        <div className="hidden md:flex items-center space-x-4">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="nav-link">
            <Instagram size={20} />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="nav-link">
            <Facebook size={20} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 ink-animation rounded-md" 
          onClick={toggleMobileMenu}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        <div className={`fixed inset-0 z-50 bg-primary transform ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } transition-transform duration-300 ease-in-out md:hidden`}>
          <div className="flex items-center justify-between p-4">
            <Logo className="h-10 w-auto" />
            <button 
              className="p-2 ink-animation rounded-md" 
              onClick={toggleMobileMenu}
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>
          <nav className="flex flex-col p-4 space-y-6">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                isActive ? 'nav-link-active text-xl' : 'nav-link text-xl'
              }
              onClick={toggleMobileMenu}
            >
              Home
            </NavLink>
            <NavLink 
              to="/portfolio" 
              className={({ isActive }) => 
                isActive ? 'nav-link-active text-xl' : 'nav-link text-xl'
              }
              onClick={toggleMobileMenu}
            >
              Portfolio
            </NavLink>
            <NavLink 
              to="/about" 
              className={({ isActive }) => 
                isActive ? 'nav-link-active text-xl' : 'nav-link text-xl'
              }
              onClick={toggleMobileMenu}
            >
              About
            </NavLink>
            <NavLink 
              to="/faq" 
              className={({ isActive }) => 
                isActive ? 'nav-link-active text-xl' : 'nav-link text-xl'
              }
              onClick={toggleMobileMenu}
            >
              FAQ
            </NavLink>
            <NavLink 
              to="/contact" 
              className={({ isActive }) => 
                isActive ? 'nav-link-active text-xl' : 'nav-link text-xl'
              }
              onClick={toggleMobileMenu}
            >
              Contact
            </NavLink>
            <Link to="/booking" className="btn-primary text-center" onClick={toggleMobileMenu}>
              Book Now
            </Link>
            
            <div className="flex items-center justify-center space-x-6 pt-6 border-t border-gray-700">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="nav-link">
                <Instagram size={24} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="nav-link">
                <Facebook size={24} />
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;