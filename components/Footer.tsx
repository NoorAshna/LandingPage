import Image from 'next/image';
import { Send } from 'lucide-react';
import { Instagram, Dribbble, Twitter, Youtube } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-neutral-black text-white py-16">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between gap-12">
                <div className="md:w-1/3">
                    <div className="flex items-center gap-2 mb-6">
                        <Image
                            src="/LogoFooter.svg"
                            alt="Logo"
                            width={120}
                            height={120}
                        />
                    </div>
                    <p className="text-neutral-silver mb-2">Copyright © 2020 Nexcent ltd.</p>
                    <p className="text-neutral-silver mb-8">All rights reserved</p>
                    <div className="flex gap-4">
                        <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
                            <Instagram size={16} className="text-white" />
                        </div>

                        <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
                            <Dribbble size={16} className="text-white" />
                        </div>

                        <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
                            <Twitter size={16} className="text-white" />
                        </div>

                        <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
                            <Youtube size={16} className="text-white" />
                        </div>
                    </div>
                </div>

                <div className="md:w-2/3 flex flex-col md:flex-row justify-between gap-8">
                    <div>
                        <h4 className="text-xl font-semibold mb-6">Company</h4>
                        <ul className="space-y-3 text-neutral-silver">
                            <li><a href="#" className="hover:text-brand-primary">About us</a></li>
                            <li><a href="#" className="hover:text-brand-primary">Blog</a></li>
                            <li><a href="#" className="hover:text-brand-primary">Contact us</a></li>
                            <li><a href="#" className="hover:text-brand-primary">Pricing</a></li>
                            <li><a href="#" className="hover:text-brand-primary">Testimonials</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-xl font-semibold mb-6">Support</h4>
                        <ul className="space-y-3 text-neutral-silver">
                            <li><a href="#" className="hover:text-brand-primary">Help center</a></li>
                            <li><a href="#" className="hover:text-brand-primary">Terms of service</a></li>
                            <li><a href="#" className="hover:text-brand-primary">Legal</a></li>
                            <li><a href="#" className="hover:text-brand-primary">Privacy policy</a></li>
                            <li><a href="#" className="hover:text-brand-primary">Status</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-xl font-semibold mb-6">Stay up to date</h4>
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="bg-gray-800 text-white px-4 py-2 rounded-md w-full focus:outline-none focus:ring-1 focus:ring-brand-primary pr-10"
                            />
                            <button className="absolute right-2 top-1/2 transform -translate-y-1/2 text-white hover:text-brand-primary">
                                <Send className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
