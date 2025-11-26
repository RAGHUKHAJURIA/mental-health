import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ScrollSection from '../components/ScrollSection';
import { HoverEffect } from '../components/ui/card-hover-effect';
import { projects } from '../components/Hero';


const Page = () => {
  return (
    <main className="min-h-screen bg-white text-black font-sans selection:bg-orange-100">
      <Navbar />
      <ScrollSection>
        <Hero />
      </ScrollSection>
      <ScrollSection className="w-full px-8">
        <div className="text-center mb-8 mt-16">
          <h2 className="text-3xl md:text-5xl font-bold text-neutral-800 dark:text-neutral-200 font-serif">
            What are you going through?
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 mt-4 text-lg">
            This is just a time that will pass
          </p>
        </div>
        <HoverEffect items={projects} />
      </ScrollSection>
    </main>
  );
};

export default Page;