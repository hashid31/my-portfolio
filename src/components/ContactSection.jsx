import { Github, Instagram, Linkedin, Mail, MapPin, Phone, Send, Twitter, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { cn } from '../lib/utils';
import {useToast} from '../hooks/use-toast';
import { useState } from "react";
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export const ContactSection = () =>{
    const {toast} = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [ref, isVisible] = useScrollAnimation({ threshold: 0.1 });
    
    // Form state
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    
    // Validation state
    const [errors, setErrors] = useState({
        name: '',
        email: '',
        message: ''
    });
    
    const [touched, setTouched] = useState({
        name: false,
        email: false,
        message: false
    });
    
    // Netlify Forms - Built-in form handling (no setup needed!)
    // When deployed to Netlify, forms with netlify attribute are automatically handled
    // No API keys, no environment variables, no third-party services needed!
    // Just deploy to Netlify and it works automatically!
    
    // Validation functions
    const validateName = (name) => {
        if (!name.trim()) {
            return 'Name is required';
        }
        if (name.trim().length < 2) {
            return 'Name must be at least 2 characters';
        }
        if (name.trim().length > 50) {
            return 'Name must be less than 50 characters';
        }
        return '';
    };
    
    const validateEmail = (email) => {
        if (!email.trim()) {
            return 'Email is required';
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return 'Please enter a valid email address';
        }
        return '';
    };
    
    const validateMessage = (message) => {
        if (!message.trim()) {
            return 'Message is required';
        }
        if (message.trim().length < 10) {
            return 'Message must be at least 10 characters';
        }
        if (message.trim().length > 1000) {
            return 'Message must be less than 1000 characters';
        }
        return '';
    };
    
    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        
        // Validate on change if field has been touched
        if (touched[name]) {
            let error = '';
            if (name === 'name') {
                error = validateName(value);
            } else if (name === 'email') {
                error = validateEmail(value);
            } else if (name === 'message') {
                error = validateMessage(value);
            }
            setErrors(prev => ({ ...prev, [name]: error }));
        }
    };
    
    // Handle blur (when user leaves field)
    const handleBlur = (e) => {
        const { name, value } = e.target;
        setTouched(prev => ({ ...prev, [name]: true }));
        
        // Validate on blur
        let error = '';
        if (name === 'name') {
            error = validateName(value);
        } else if (name === 'email') {
            error = validateEmail(value);
        } else if (name === 'message') {
            error = validateMessage(value);
        }
        setErrors(prev => ({ ...prev, [name]: error }));
    };
    
    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Mark all fields as touched
        setTouched({
            name: true,
            email: true,
            message: true
        });
        
        // Validate all fields
        const nameError = validateName(formData.name);
        const emailError = validateEmail(formData.email);
        const messageError = validateMessage(formData.message);
        
        setErrors({
            name: nameError,
            email: emailError,
            message: messageError
        });
        
        // If there are errors, don't submit
        if (nameError || emailError || messageError) {
            toast({
                title: "Validation Error",
                description: "Please fix the errors in the form before submitting.",
                variant: "destructive"
            });
            return;
        }
        
        setIsSubmitting(true);
        
        try {
            // Netlify Forms - Works automatically when deployed to Netlify
            // For local development, it will log to console
            // In production (Netlify), it automatically sends emails
            
            const formDataToSubmit = new FormData();
            formDataToSubmit.append('form-name', 'contact');
            formDataToSubmit.append('name', formData.name);
            formDataToSubmit.append('email', formData.email);
            formDataToSubmit.append('message', formData.message);
            
            // In production (Netlify), this will be handled automatically
            // In development, we'll simulate success
            const isProduction = import.meta.env.PROD;
            
            if (isProduction) {
                // Production: Submit to Netlify Forms
                // Netlify Forms expects form-urlencoded format
                const encodedData = new URLSearchParams();
                encodedData.append('form-name', 'contact');
                encodedData.append('name', formData.name);
                encodedData.append('email', formData.email);
                encodedData.append('message', formData.message);
                
                const response = await fetch('/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: encodedData.toString()
                });
                
                if (!response.ok) {
                    throw new Error('Failed to send message');
                }
            } else {
                // Development: Log to console (Netlify Forms only works in production)
                console.log('Contact Form Submission (Dev Mode):', {
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    timestamp: new Date().toISOString(),
                    note: 'In production, this will be sent via Netlify Forms automatically'
                });
            }
            
            // Success message
            toast({
                title: "Message sent!",
                description: isProduction 
                    ? "Thank you for your message. I'll get back to you soon!" 
                    : "Message logged (Netlify Forms will work in production)",
            });
            
            // Reset form
            setFormData({
                name: '',
                email: '',
                message: ''
            });
            setTouched({
                name: false,
                email: false,
                message: false
            });
            setErrors({
                name: '',
                email: '',
                message: ''
            });
            
        } catch (error) {
            console.error('Form submission error:', error);
            toast({
                title: "Failed to send message",
                description: "Something went wrong. Please try again or contact me directly at mohammadh30321@gmail.com",
                variant: "destructive"
            });
        } finally {
            setIsSubmitting(false);
        }
    }
    return (<section id="contact" className="py-24 px-4 relative bg-secondary">
        <div ref={ref} className={cn("container mx-auto max-w-5xl transition-all duration-1000", 
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Get in <span className="text-primary">Touch</span> </h2>
        
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">I'd love to hear from you! Whether you're interested in collaborating, have questions about my work, or just want to connect, feel free to reach out. I'm always open to new opportunities and ideas.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
                <h3 className="text-2xl font-semibold mb-6">Contact info</h3>
                <div className="space-y-6 justify-center">
                    <div className="flex items-start space-x-4 ">
                        <div className="p-3 rounded-full bg-primary/10">
                            <Mail className="h-6 w-6 text-primary"/>
                        </div>
                        <div>
                            <h4 className="font-medium">Email</h4>
                            <a href="mailto:mohammadh30321@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">mohammadh30321@gmail.com</a>
                        </div>
                    </div>
                    <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-full bg-primary/10">
                            <Phone className="h-6 w-6 text-primary"/>
                        </div>
                        <div>
                            <h4 className="font-medium">Phone</h4>
                            <a href="tel:+919876543210" className="text-muted-foreground hover:text-primary transition-colors">+91 9876543210</a>
                        </div>
                    </div>
                    <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-full bg-primary/10">
                            <MapPin className="h-6 w-6 text-primary"/>
                        </div>
                        <div>
                            <h4 className="font-medium">Location</h4>
                            <a className="text-muted-foreground hover:text-primary transition-colors">Jammu & Kashmir</a>
                        </div>
                    </div>
                </div>
                <div className="pt-8">
                    <h4 className="font-medium mb-4">Connect With Me</h4>
                    <div className="flex space-x-4 justify-center">
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile">
                            <Linkedin />
                        </a>
                        <a href="https://github.com/hashid31" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile">
                            <Github />
                        </a>
                        {/* <a href="https://x.com" target="_blank">
                            <Twitter />
                        </a> */}
                        {/* <a href="https://instagram.com" target="_blank">
                            <Instagram />
                        </a> */}
                    </div>
                </div>
            </div>
            <div className="bg-card p-8 rounded-lg shadow-xs">
                <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>
                <form 
                    onSubmit={handleSubmit} 
                    className="space-y-6" 
                    noValidate
                    name="contact"
                    data-netlify="true"
                    netlify-honeypot="bot-field"
                >
                    {/* Hidden inputs for Netlify Forms */}
                    <input type="hidden" name="form-name" value="contact" />
                    {/* Honeypot field for spam protection */}
                    <input type="hidden" name="bot-field" />
                    <div>
                        <label
                         htmlFor="name" 
                         className="block text-sm font-medium mb-2">
                            Name <span className="text-destructive">*</span>
                        </label>
                        <div className="relative">
                            <input 
                                type="text" 
                                id="name" 
                                name="name" 
                                value={formData.name}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={cn(
                                    "w-full px-4 py-3 rounded-md border bg-background focus:outline-none focus:ring-2 transition-colors",
                                    errors.name 
                                        ? "border-destructive focus:ring-destructive" 
                                        : touched.name && !errors.name
                                        ? "border-green-500 focus:ring-primary"
                                        : "border-input focus:ring-primary"
                                )}
                                placeholder="Your name" 
                            />
                            {touched.name && !errors.name && formData.name && (
                                <CheckCircle2 className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-green-500" />
                            )}
                            {errors.name && (
                                <XCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-destructive" />
                            )}
                        </div>
                        {errors.name && (
                            <p className="mt-1 text-sm text-destructive flex items-center gap-1">
                                <AlertCircle size={14} />
                                {errors.name}
                            </p>
                        )}
                    </div>
                    
                    <div>
                        <label
                         htmlFor="email" 
                         className="block text-sm font-medium mb-2">
                            Email ID <span className="text-destructive">*</span>
                        </label>
                        <div className="relative">
                            <input 
                                type="email" 
                                id="email" 
                                name="email" 
                                value={formData.email}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={cn(
                                    "w-full px-4 py-3 rounded-md border bg-background focus:outline-none focus:ring-2 transition-colors",
                                    errors.email 
                                        ? "border-destructive focus:ring-destructive" 
                                        : touched.email && !errors.email
                                        ? "border-green-500 focus:ring-primary"
                                        : "border-input focus:ring-primary"
                                )}
                                placeholder="your.email@example.com" 
                            />
                            {touched.email && !errors.email && formData.email && (
                                <CheckCircle2 className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-green-500" />
                            )}
                            {errors.email && (
                                <XCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-destructive" />
                            )}
                        </div>
                        {errors.email && (
                            <p className="mt-1 text-sm text-destructive flex items-center gap-1">
                                <AlertCircle size={14} />
                                {errors.email}
                            </p>
                        )}
                    </div>
                    
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <label
                             htmlFor="message" 
                             className="block text-sm font-medium">
                                Your Message <span className="text-destructive">*</span>
                            </label>
                            <span className={cn(
                                "text-xs",
                                formData.message.length > 1000 
                                    ? "text-destructive" 
                                    : formData.message.length > 800
                                    ? "text-yellow-500"
                                    : "text-muted-foreground"
                            )}>
                                {formData.message.length}/1000
                            </span>
                        </div>
                        <div className="relative">
                            <textarea 
                                id="message" 
                                name="message" 
                                value={formData.message}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                rows={6}
                                maxLength={1000}
                                className={cn(
                                    "w-full px-4 py-3 rounded-md border bg-background focus:outline-none focus:ring-2 transition-colors resize-none",
                                    errors.message 
                                        ? "border-destructive focus:ring-destructive" 
                                        : touched.message && !errors.message
                                        ? "border-green-500 focus:ring-primary"
                                        : "border-input focus:ring-primary"
                                )}
                                placeholder="Type your message here (minimum 10 characters)" 
                            />
                            {touched.message && !errors.message && formData.message && (
                                <CheckCircle2 className="absolute right-3 top-3 h-5 w-5 text-green-500" />
                            )}
                            {errors.message && (
                                <XCircle className="absolute right-3 top-3 h-5 w-5 text-destructive" />
                            )}
                        </div>
                        {errors.message && (
                            <p className="mt-1 text-sm text-destructive flex items-center gap-1">
                                <AlertCircle size={14} />
                                {errors.message}
                            </p>
                        )}
                        {!errors.message && formData.message.length > 0 && formData.message.length < 10 && (
                            <p className="mt-1 text-sm text-muted-foreground">
                                {10 - formData.message.length} more characters required
                            </p>
                        )}
                    </div>
                    
                    <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className={cn(
                            "cosmic-button w-full flex items-center justify-center gap-2",
                            isSubmitting && "opacity-70 cursor-not-allowed"
                        )}
                    >
                        {isSubmitting ? (
                            <>
                                <span className="animate-spin">⏳</span>
                                Sending...
                            </>
                        ) : (
                            <>
                                Send Message
                                <Send size={16} />
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
        
        </div>
        </section>);
}