import { Head } from '@inertiajs/react';
import Navbar from '@/Components/Navbar';
import HeroSlider from '@/Components/HeroSlider';
import BrandCarousel from '@/Components/BrandCarousel';
import RelevantProducts from '@/Components/RelevantProducts';
import CategoriesSection from '@/Components/CategoriesSection';
import AboutSection from '@/Components/AboutSection';
import ContactSection from '@/Components/ContactSection';
import HomeVideoSection from '@/Components/HomeVideoSection';
import WhatsAppFloatingButton from '@/Components/WhatsAppFloatingButton';

export default function Home({ sliders, brands, categories, relevantProducts, homeVideo, about, contact }) {
    return (
        <div className="min-h-screen bg-gray-50 font-sans antialiased text-gray-900 scroll-smooth">
            <Head title="SKE Component | Componentes Electrónicos Industriales en México" />

            <Navbar />

            <main>
                <HeroSlider sliders={sliders} />

                <BrandCarousel brands={brands} />

                <RelevantProducts products={relevantProducts} />

                <HomeVideoSection video={homeVideo} />

                <CategoriesSection categories={categories} />

                <AboutSection about={about} />

                <ContactSection contact={contact} />
            </main>

            {/* WhatsApp Floating Button */}
            <WhatsAppFloatingButton contact={contact} />
        </div>
    );
}
