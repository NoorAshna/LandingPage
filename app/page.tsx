import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Clients from "@/components/Clients";
import Community from "@/components/Community";
import Unlock from "@/components/Unlock";
import Achievements from "@/components/Achievements";
import Calendar from "@/components/Calendar";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";


export default function Home() {
    return (
        <main className="flex min-h-screen flex-col bg-white">
            <Navbar />
            <Hero />
            <Clients />
            <Community />
            <Unlock />
            <Achievements />
            <Calendar />
            <Testimonials />
            <Blog />
            <CTA />
            <Footer />
        </main>
    );
}
