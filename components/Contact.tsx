import React, { useState, useRef } from 'react';
import { Mail, MapPin, Linkedin, Github, Twitter } from 'lucide-react';
import Reveal from './Reveal';

// 1. Interface di luar komponen
interface FormData {
    firstName: string;
    lastName: string;
    email: string;
    message: string;
}

const Contact: React.FC = () => {
    // 2. Hooks (useState, useRef) - taruh di paling atas dalam komponen
    const formRef = useRef<HTMLFormElement>(null);
    const [formData, setFormData] = useState<FormData>({
        firstName: '',
        lastName: '',
        email: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

    // 3. Handler functions - taruh di sini setelah hooks
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        const form = new FormData(formRef.current!);

        try {
            const response = await fetch('https://formsubmit.co/gusvinandaellyaruswati@gmail.com', {
                method: 'POST',
                body: form,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                setSubmitStatus('success');
                // Reset form setelah sukses
                setFormData({ firstName: '', lastName: '', email: '', message: '' });
            } else {
                setSubmitStatus('error');
            }
        } catch (error) {
            console.error('Submit error:', error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    // 4. Return JSX - taruh di paling bawah
    return (
        <section id="contact" className="py-20 relative overflow-hidden scroll-mt-28">
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid md:grid-cols-2 gap-16">

                    {/* Contact Info */}
                    <div className="space-y-8">
                        <Reveal>
                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold text-white font-display mb-4">Let's Collaborate</h2>
                                <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-6"></div>
                                <p className="text-slate-300 text-lg leading-relaxed">
                                    Interested in building something great together? Don't hesitate to contact me for project discussions or just to say hello.
                                </p>
                            </div>
                        </Reveal>

                        <Reveal delay={200}>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 text-slate-300 group">
                                    <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-slate-500">Email</div>
                                        <div className="font-medium">gusvinandaellyaruswati@gmail.com</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 text-slate-300 group">
                                    <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-slate-500">Location</div>
                                        <div className="font-medium">Semarang, Indonesia</div>
                                    </div>
                                </div>
                            </div>
                        </Reveal>

                        <Reveal delay={400}>
                            <div className="pt-8">
                                <h4 className="text-white font-medium mb-4">Follow Me</h4>
                                <div className="flex gap-4">
                                    {[Github, Linkedin, Twitter].map((Icon, idx) => (
                                        <a key={idx} href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary transition-all duration-300 hover:scale-110">
                                            <Icon className="w-5 h-5" />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    {/* Contact Form */}
                    <Reveal delay={300}>
                        <form
                            ref={formRef}
                            onSubmit={handleSubmit}
                            className="glass-card p-8 rounded-2xl border-t border-white/10 space-y-6 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500"
                        >
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">First Name</label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary"
                                        placeholder="John"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">Last Name</label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary"
                                        placeholder="Doe"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary"
                                    placeholder="john@example.com"
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Message</label>
                                <textarea
                                    rows={4}
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors resize-none focus:ring-1 focus:ring-primary"
                                    placeholder="Tell me about your project..."
                                    required
                                ></textarea>
                            </div>

                            {/* Status messages */}
                            {submitStatus === 'success' && (
                                <div className="text-green-400 text-sm">
                                    ✓ Message sent successfully!
                                </div>
                            )}

                            {submitStatus === 'error' && (
                                <div className="text-red-400 text-sm">
                                    ✗ Failed to send message. Please try again.
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-3.5 bg-gradient-to-r from-primary to-secondary hover:opacity-90 rounded-lg text-white font-bold tracking-wide transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </Reveal>

                </div>
            </div>
        </section>
    );
};

export default Contact;
