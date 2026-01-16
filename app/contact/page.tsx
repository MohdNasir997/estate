import type { Metadata } from 'next';
import { Navbar } from '@/src/components/estate/layout/Navbar';
import { Footer } from '@/src/components/estate/layout/Footer';
import { MobileNav } from '@/src/components/estate/layout/MobileNav';
import { ContactForm } from '@/src/components/estate/contact/ContactForm';
import { SectionHeader } from '@/src/components/estate/ui/SectionHeader';

export const metadata: Metadata = {
  title: 'Contact Us - Vistahaven',
  description: 'Get in touch with our real estate experts. We\'re here to help you find your perfect property.',
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-900 dark:to-blue-950 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                Contact Us
              </h1>
              <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
                Have questions about our properties or services? We&apos;re here to help you find your perfect home.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form Section */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <SectionHeader
              title="Get in Touch"
              subtitle="Fill out the form below and our team will get back to you within 24 hours."
            />
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
      <MobileNav />
    </>
  );
}
