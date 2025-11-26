import React from 'react';
import Image from 'next/image';
import FadeIn from './FadeIn';



const Hero = () => {
  return (
    <div className="flex flex-col gap-10">
      <section className="w-[98%] mx-auto mt-2 bg-[#F3F4F6] rounded-[3rem] px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-0 items-center overflow-hidden relative">
        {/* Left Content */}
        <div className="space-y-8 lg:pl-20">
          <FadeIn delay={100}>
            {/* Badge */}
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white"></div>
                <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white"></div>
                <div className="w-8 h-8 rounded-full bg-black text-white text-xs flex items-center justify-center border-2 border-white font-bold">
                  ⌘
                </div>
              </div>
              <div className="text-sm font-medium">
                <span className="font-bold">20M+ User</span>
                <br />
                <span className="text-gray-600 border-b border-gray-400">Read Our Success Stories</span>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            {/* Title */}
            <h1 className="text-5xl lg:text-8xl font-serif tracking-tight">
              Heal<sup className="text-2xl lg:text-4xl font-sans">+</sup>
            </h1>
          </FadeIn>

          <FadeIn delay={300}>
            {/* Subtitle */}
            <p className="text-xl text-gray-600 max-w-md leading-relaxed">
              Improve Mental Well-being, And Harness Ai-Powered Therapy — Up To 50x Faster.
            </p>
          </FadeIn>

          <FadeIn delay={400}>
            {/* Testimonial */}
            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                   {/* Placeholder Avatar */}
                   <div className="w-full h-full bg-gray-300"></div>
                </div>
                <div className="text-sm">
                  <div className="font-medium">Loved the performance <span className="mx-2 text-gray-300">/</span> ★ 4.9</div>
                  <div className="text-gray-500">100% Satisfied</div>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={500}>
            {/* CTA Buttons */}
            <div className="flex items-center gap-6 pt-4">
              <button className="bg-black text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 hover:scale-105 transition-all duration-300">
                Download — It's Free
              </button>
              <button className="font-medium flex items-center gap-2 hover:gap-3 transition-all duration-300">
                Our Pricing <span>↗</span>
              </button>
            </div>
          </FadeIn>
        </div>

        {/* Right Content (Image & Floating Cards) */}
        <FadeIn delay={300} className="relative flex justify-center lg:justify-start">
          <div className="relative w-full max-w-md lg:max-w-lg mx-auto lg:mx-0">
            {/* Main Image */}
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl aspect-square group">
              <Image 
                src="/hero-peace.png" 
                alt="Mental Health Hero" 
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-black/10 to-transparent pointer-events-none"></div>
            </div>

            {/* Floating Card 1: Fit Check */}
            <div className="hidden lg:flex absolute top-12 -left-8 bg-white/90 backdrop-blur-sm p-3 rounded-2xl shadow-lg items-center gap-3 animate-bounce-slow z-10">
               <div className="w-6 h-6 bg-orange-400 rounded text-white flex items-center justify-center text-xs">✓</div>
               <span className="text-sm font-medium">How are you feeling?</span>
            </div>

            {/* Floating Card 2: Design Check */}
            <div className="hidden lg:flex absolute top-32 -left-2 bg-white/90 backdrop-blur-sm p-3 rounded-2xl shadow-lg items-center gap-3 z-10">
               <div className="w-6 h-6 bg-blue-500 rounded text-white flex items-center justify-center text-xs">✓</div>
               <span className="text-sm font-medium">Feeling better?</span>
            </div>

            {/* Floating Card 3: Stats */}
            <div className="hidden lg:block absolute top-8 -right-6 bg-white/60 backdrop-blur-md border border-white/50 p-6 rounded-3xl shadow-xl w-48 z-10">
              <div className="text-xs font-medium text-gray-800 mb-2">— UP TO</div>
              <div className="text-4xl font-bold text-gray-900 mb-1">60%</div>
              <div className="text-sm text-gray-700 leading-tight">Less stress this week</div>
            </div>

            {/* Floating Card 4: Product/Session */}
            <div className="hidden lg:flex absolute bottom-8 -right-10 bg-white/80 backdrop-blur-md p-4 rounded-3xl shadow-xl items-center gap-4 max-w-xs z-10">
               <div className="w-16 h-16 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                 <div className="w-full h-full bg-orange-100 flex items-center justify-center text-2xl">🧘‍♀️</div>
               </div>
               <div>
                 <div className="font-medium text-gray-900">Mindfulness Session</div>
                 <div className="text-xl font-bold">$Free</div>
                 <div className="flex items-center gap-1 text-xs font-medium mt-1">
                   <span>★ 4.6</span>
                 </div>
               </div>
            </div>
          </div>
        </FadeIn>
      </section>


    </div>
  );
};

export const projects = [
  {
    title: "Meditation",
    description:
      "Guided meditation sessions to help you relax and find inner peace.",
    link: "#",
  },
  {
    title: "Therapy",
    description:
      "Connect with licensed therapists for personalized mental health support.",
    link: "#",
  },
  {
    title: "Journaling",
    description:
      "Track your mood and thoughts with our secure and private journaling tools.",
    link: "#",
  },
  {
    title: "Community",
    description:
      "Join a supportive community of individuals on similar mental health journeys.",
    link: "#",
  },
  {
    title: "Resources",
    description:
      "Access a wealth of articles, videos, and guides on mental well-being.",
    link: "#",
  },
  {
    title: "Emergency",
    description:
      "Immediate access to crisis hotlines and emergency support services.",
    link: "#",
  },
];

export default Hero;
