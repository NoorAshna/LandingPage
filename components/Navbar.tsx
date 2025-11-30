'use client';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { label: 'Home', href: '/' },
        { label: 'Service', href: '#service' },
        { label: 'Feature', href: '#feature' },
        { label: 'Product', href: '#product' },
        { label: 'Testimonial', href: '#testimonial' },
        { label: 'FAQ', href: '#faq' },
    ];

    return (
        <header className="bg-white sticky top-0 z-50 shadow-sm">
            <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link href="/" className="flex items-center space-x-2">

                    <div className="text-2xl font-bold text-brand-secondary flex items-center gap-1">
                        <img src="Logo.svg" alt="Logo" />
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-8 items-center">
                    {navItems.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="text-neutral-grey hover:text-brand-primary transition-colors"
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>


                <div className="hidden md:flex space-x-4 items-center">
                    <button className="text-brand-primary font-medium hover:text-brand-primary/80">Login</button>
                    <button className="bg-brand-primary text-white px-5 py-2.5 rounded-md hover:bg-brand-primary/90 transition-colors">
                        Sign up
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-neutral-d_grey"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <Menu />
                </button>
            </nav>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-brand-primary py-4 px-4 space-y-4 fixed top-16 left-0 right-0 z-40">
                    {navItems.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="block text-white hover:text-neutral-silver"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <div className="flex flex-col space-y-2 mt-4 border-t border-white/20 pt-4">
                        <button className="text-white text-left">Login</button>
                        <button className="bg-white text-brand-primary px-4 py-2 rounded-md w-full">Sign up</button>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
