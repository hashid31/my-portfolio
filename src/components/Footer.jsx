import { ArrowUp, Github, Linkedin, Mail } from "lucide-react"

export const Footer = ()=>{
    const currentYear = new Date().getFullYear();
    return (
        <footer className="py-12 px-4 bg-card relative border-t border-border mt-12">
            <div className="container mx-auto max-w-5xl">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
                    <div className="text-center md:text-left">
                        <h3 className="text-xl font-bold text-primary mb-2">Mohammad Hashid</h3>
                        <p className="text-sm text-muted-foreground">Software Developer & Cybersecurity Enthusiast</p>
                    </div>
                    
                    <div className="flex flex-wrap justify-center gap-4">
                        <a 
                            href="https://github.com/hashid31" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="p-2 rounded-full bg-primary/10 hover:bg-primary/30 text-primary transition-colors"
                            aria-label="GitHub Profile"
                        >
                            <Github size={20} />
                        </a>
                        <a 
                            href="https://linkedin.com" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="p-2 rounded-full bg-primary/10 hover:bg-primary/30 text-primary transition-colors"
                            aria-label="LinkedIn Profile"
                        >
                            <Linkedin size={20} />
                        </a>
                        <a 
                            href="mailto:mohammadh30321@gmail.com" 
                            className="p-2 rounded-full bg-primary/10 hover:bg-primary/30 text-primary transition-colors"
                            aria-label="Send Email"
                        >
                            <Mail size={20} />
                        </a>
                    </div>
                </div>
                
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t border-border">
                    <p className="text-sm text-muted-foreground text-center md:text-left">
                        &copy; {currentYear} Mohammad Hashid. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-muted-foreground">
                        <a 
                            href="#about" 
                            className="hover:text-primary transition-colors"
                            onClick={(e) => {
                                e.preventDefault();
                                const targetElement = document.getElementById('about');
                                if (targetElement) {
                                    const offsetTop = targetElement.offsetTop - 80;
                                    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                                }
                            }}
                        >
                            About
                        </a>
                        <a 
                            href="#skills" 
                            className="hover:text-primary transition-colors"
                            onClick={(e) => {
                                e.preventDefault();
                                const targetElement = document.getElementById('skills');
                                if (targetElement) {
                                    const offsetTop = targetElement.offsetTop - 80;
                                    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                                }
                            }}
                        >
                            Skills
                        </a>
                        <a 
                            href="#projects" 
                            className="hover:text-primary transition-colors"
                            onClick={(e) => {
                                e.preventDefault();
                                const targetElement = document.getElementById('projects');
                                if (targetElement) {
                                    const offsetTop = targetElement.offsetTop - 80;
                                    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                                }
                            }}
                        >
                            Projects
                        </a>
                        <a 
                            href="#contact" 
                            className="hover:text-primary transition-colors"
                            onClick={(e) => {
                                e.preventDefault();
                                const targetElement = document.getElementById('contact');
                                if (targetElement) {
                                    const offsetTop = targetElement.offsetTop - 80;
                                    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                                }
                            }}
                        >
                            Contact
                        </a>
                    </div>
                    <a 
                        href="#hero" 
                        className="p-2 rounded-full bg-primary/10 hover:bg-primary/30 text-primary transition-colors" 
                        aria-label="Scroll to top"
                        onClick={(e) => {
                            e.preventDefault();
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                    >
                        <ArrowUp size={20} />
                    </a>
                </div>
            </div>
        </footer>
    )
}