import React from 'react';
import { Helmet } from 'react-helmet';
import Hero from '@/components/home/Hero';
import Stats from '@/components/home/Stats';
import ServicesOverview from '@/components/home/ServicesOverview';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import IndustriesCarousel from '@/components/home/IndustriesCarousel';
import ProcessTimeline from '@/components/home/ProcessTimeline';
import CaseStudySpotlight from '@/components/home/CaseStudySpotlight';
import Testimonials from '@/components/home/Testimonials';
import CareersPeek from '@/components/home/CareersPeek';
import BlogPreview from '@/components/home/BlogPreview';
import CtaSection from '@/components/home/CtaSection';

const Home = () => {
    return (
        <>
            <Helmet>
                <title>TechFlow - Elite IT Talent & Consulting Solutions</title>
                <meta name="description" content="Future-proof your business with TechFlow. We provide top-tier IT talent, world-class consulting, and expert-led tech courses to accelerate your success." />
                <meta name="keywords" content="IT consulting, IT staffing, tech talent, software development, cybersecurity, cloud solutions, tech courses, IT recruitment" />
                <meta property="og:title" content="TechFlow - Elite IT Talent & Consulting Solutions" />
                <meta property="og:description" content="Future-proof your business with TechFlow. We provide top-tier IT talent, world-class consulting, and expert-led tech courses to accelerate your success." />
                <meta property="og:type" content="website" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="TechFlow - Elite IT Talent & Consulting Solutions" />
                <meta name="twitter:description" content="Future-proof your business with TechFlow. We provide top-tier IT talent, world-class consulting, and expert-led tech courses to accelerate your success." />
            </Helmet>
            <main>
                <Hero />
                <Stats />
                <ServicesOverview />
                <WhyChooseUs />
                <IndustriesCarousel />
                <ProcessTimeline />
                <CaseStudySpotlight />
                <Testimonials />
                <CareersPeek />
                <BlogPreview />
                <CtaSection />
            </main>
        </>
    );
};

export default Home;