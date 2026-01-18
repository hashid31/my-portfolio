import {cn} from '../lib/utils'
import { X, Menu } from 'lucide-react';
import { useEffect, useState } from 'react'

const navItems = [
    {name:"Home",href: "#hero", id: "hero"},
    {name:"About",href: "#about", id: "about"},
    {name:"Skills",href: "#skills", id: "skills"},
    {name:"Projects",href: "#projects", id: "projects"},
    {name:"Contact",href: "#contact", id: "contact"},
]

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("hero");
    
    useEffect(()=> {
        const handleScroll = () =>{
            setIsScrolled(window.scrollY > 10)
            
            // Determine active section based on scroll position
            const sections = navItems.map(item => item.id);
            const scrollPosition = window.scrollY + 100; // Offset for navbar height
            
            for (let i = sections.length - 1; i >= 0; i--) {
                const section = document.getElementById(sections[i]);
                if (section && section.offsetTop <= scrollPosition) {
                    setActiveSection(sections[i]);
                    break;
                }
            }
        }
        
        window.addEventListener("scroll",handleScroll)
        handleScroll(); // Check on mount
        return () => window.removeEventListener("scroll",handleScroll)
    },[])
    
    const handleNavClick = (e, href) => {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80; // Account for navbar height
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            setIsMenuOpen(false);
        }
    }
  return (
    
    <nav className={cn("fixed w-full z-40 transition-all duration-300", 
        isScrolled ? "py-3 bg-background/80 backdrop-blur-md shadow-xs" : "py-5"
    )}>
        <div className='container flex items-center justify-between'>
            <a href="#hero" className='text-xl font-bold text-primary flex items-center'>
                <span className='relative z-10'>
                    <span className="text-glow text-foreground"> My </span> Portfolio
                </span>
            </a>

        <div className='hidden md:flex space-x-8'>
            {navItems.map((item,key) => (
                <a 
                    key={key} 
                    href={item.href} 
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={cn(
                        'transition-colors duration-300',
                        activeSection === item.id 
                            ? 'text-primary font-semibold' 
                            : 'text-foreground/80 hover:text-primary'
                    )}
                >
                    {item.name}
                </a>
            ))}
        </div>

        <button onClick={() => setIsMenuOpen((prev) => !prev)}
            className='md:hidden p-2 text-foreground z-50'
            aria-label={isMenuOpen ? "Close Menu":"Open Menu"}
            >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />} </button>
        <div className={cn("fixed inset-0 bg-background/90 backdrop-blur-md z-40 flex flex-col items-center justify-center",
            "transition-all duration-300 md:hidden", 
            isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"

        )}>
            <div className='flex flex-col space-y-8 text-xl'>
                {navItems.map((item,key) => (
                    <a 
                        key={key} 
                        onClick={(e) => {
                            handleNavClick(e, item.href);
                            setIsMenuOpen(false);
                        }} 
                        href={item.href} 
                        className={cn(
                            'transition-colors duration-300',
                            activeSection === item.id 
                                ? 'text-primary font-semibold' 
                                : 'text-foreground/80 hover:text-primary'
                        )}
                    >
                        {item.name}
                    </a>
                ))}
            </div>
        </div>  
        </div>

    </nav>
  )
}

