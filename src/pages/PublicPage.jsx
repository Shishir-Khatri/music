import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import MusicSection from '../components/MusicSection';
import EventsSection from '../components/EventsSection';
import GallerySection from '../components/GallerySection';
import ContactSection from '../components/ContactSection';
import NewsletterSection from '../components/NewsletterSection';
import Footer from '../components/Footer';
import CustomCursor from '../components/CustomCursor';
import { useEffect, lazy, Suspense } from 'react';
import { gsap } from 'gsap';

// Lazy load Three.js scene — it's ~600KB and not needed for initial paint
const ThreeScene = lazy(() => import('../components/ThreeScene'));

import SmoothScroll from '../components/SmoothScroll';

export default function PublicPage() {
    useEffect(() => {
        // Scroll animations for [data-animate] elements
        const setupObserver = () => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const el = entry.target;
                        const animType = el.getAttribute('data-animate');
                        const rawDelay = parseFloat(el.getAttribute('data-delay') || '0');
                        const delay = Math.min(rawDelay * 0.5, 0.35);

                        gsap.fromTo(el,
                            {
                                opacity: 0,
                                y: animType === 'fade-up' ? 28 : 0,
                                x: animType === 'fade-left' ? 28 : animType === 'fade-right' ? -28 : 0,
                            },
                            {
                                opacity: 1,
                                y: 0,
                                x: 0,
                                duration: 0.55,
                                delay,
                                ease: 'power2.out',
                                force3D: true,
                                clearProps: 'transform'
                            }
                        );
                        observer.unobserve(el);
                    }
                });
            }, { threshold: 0.1 });

            // Initial observation
            document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

            // Watch for dynamically added elements inside #main-content
            const mainEl = document.getElementById('main-content') || document.body;
            const mutationObserver = new MutationObserver((mutations) => {
                mutations.forEach(mutation => {
                    mutation.addedNodes.forEach(node => {
                        if (node.nodeType === 1) {
                            if (node.hasAttribute('data-animate')) {
                                observer.observe(node);
                            }
                            node.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
                        }
                    });
                });
            });

            mutationObserver.observe(mainEl, { childList: true, subtree: true });

            return () => {
                observer.disconnect();
                mutationObserver.disconnect();
            };
        };

        const cleanup = setupObserver();
        return cleanup;
    }, []);

    return (
        <SmoothScroll>
            <CustomCursor />
            <Suspense fallback={null}>
                <ThreeScene />
            </Suspense>
            <Navbar />
            <main id="main-content">
                <HeroSection />
                <AboutSection />
                <MusicSection />
                <EventsSection />
                <GallerySection />
                <ContactSection />
                <NewsletterSection />
            </main>
            <Footer />
        </SmoothScroll>
    );
}
