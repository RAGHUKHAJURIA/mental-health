import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import FadeIn from '../components/FadeIn';

const Page = () => {
  return (
    <main className="min-h-screen bg-white text-black font-sans selection:bg-orange-100">
      <Navbar />
      <FadeIn>
        <Hero />
      </FadeIn>
    </main>
  );
};

export default Page;