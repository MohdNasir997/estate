'use client';

import { Navbar } from '@/src/components/estate/layout/Navbar';
import { Footer } from '@/src/components/estate/layout/Footer';
import { MobileNav } from '@/src/components/estate/layout/MobileNav';
import { AgentCard } from '@/src/components/estate/agents/AgentCard';
import { agents } from '@/src/data/agents';

export default function AgentsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-900 dark:to-blue-950 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                Our Expert Agents
              </h1>
              <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
                Meet our team of experienced professionals dedicated to helping you find your perfect property
              </p>
            </div>
          </div>
        </div>

        {/* Agents Grid */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            {/* Results Count */}
            <div className="mb-6">
              <p className="text-gray-600 dark:text-gray-300">
                Showing <span className="font-semibold text-gray-900 dark:text-white">{agents.length}</span> expert agents
              </p>
            </div>

            {/* Responsive Grid Layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {agents.map((agent) => (
                <AgentCard key={agent.id} agent={agent} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileNav />
    </>
  );
}
