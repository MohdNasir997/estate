'use client';

import { useParams } from 'next/navigation';
import { Navbar } from '@/src/components/estate/layout/Navbar';
import { Footer } from '@/src/components/estate/layout/Footer';
import { MobileNav } from '@/src/components/estate/layout/MobileNav';
import { getAgentById } from '@/src/data/agents';
import { Star, Mail, Phone, Linkedin, MapPin, ArrowLeft, User, MessageSquare, CheckCircle2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { motion } from 'motion/react';
import { useState } from 'react';

export default function ContactAgentPage() {
  const params = useParams();
  const agentId = params.id;
  const agent = getAgentById(agentId || '');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitSuccessful, setIsSubmitSuccessful] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: agent ? `Inquiry with ${agent.name}` : '',
    message: '',
  });

  if (!agent) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Agent Not Found
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              The agent you&apos;re looking for doesn&apos;t exist or has been removed.
            </p>
            <Link href="/agents">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold">
                View All Agents
              </button>
            </Link>
          </div>
        </main>
        <Footer />
        <MobileNav />
      </>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Form submitted:', formData);
    setIsSubmitting(false);
    setIsSubmitSuccessful(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: agent ? `Inquiry with ${agent.name}` : '',
      message: '',
    });
    setIsSubmitSuccessful(false);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-900 dark:to-blue-950 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <Link href="/agents" className="inline-flex items-center gap-2 text-blue-100 hover:text-white mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">Back to Agents</span>
            </Link>
            <div className="flex flex-col md:flex-row items-center gap-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="flex-shrink-0"
              >
                <Avatar className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-xl">
                  <AvatarImage
                    src={agent.image}
                    alt={agent.name}
                    className="object-cover"
                  />
                  <AvatarFallback className="w-full h-full text-5xl md:text-6xl font-bold bg-blue-600 text-white">
                    {agent.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              </motion.div>
              <div className="text-center md:text-left">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">
                  Contact {agent.name}
                </h1>
                <p className="text-lg md:text-xl text-blue-100 mb-4">
                  {agent.role}
                </p>
                <div className="flex items-center justify-center md:justify-start gap-1">
                  {[...Array(agent.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Agent Info & Contact Form */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Agent Info Card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-1"
              >
                <Card className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 sticky top-24">
                  <div className="text-center mb-6">
                    <Avatar className="w-24 h-24 mx-auto rounded-full border-4 border-blue-100 dark:border-gray-700">
                      <AvatarImage
                        src={agent.image}
                        alt={agent.name}
                        className="object-cover"
                      />
                      <AvatarFallback className="w-full h-full text-4xl font-bold bg-blue-600 text-white">
                        {agent.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-4 mb-1">
                      {agent.name}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      {agent.role}
                    </p>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center justify-center gap-1 mb-6">
                    {[...Array(agent.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-center gap-2 mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                      {agent.propertiesSold}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      Properties Sold
                    </span>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-4">
                    {agent.email && (
                      <a
                        href={`mailto:${agent.email}`}
                        className="flex items-center gap-3 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        <div className="p-2 rounded-full bg-blue-100 dark:bg-gray-700">
                          <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <span className="text-sm break-all">{agent.email}</span>
                      </a>
                    )}
                    {agent.phone && (
                      <a
                        href={`tel:${agent.phone}`}
                        className="flex items-center gap-3 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        <div className="p-2 rounded-full bg-blue-100 dark:bg-gray-700">
                          <Phone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <span>{agent.phone}</span>
                      </a>
                    )}
                    {agent.linkedin && (
                      <a
                        href={agent.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        <div className="p-2 rounded-full bg-blue-100 dark:bg-gray-700">
                          <Linkedin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <span className="text-sm">LinkedIn Profile</span>
                      </a>
                    )}
                  </div>
                </Card>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-2"
              >
                <Card className="bg-white dark:bg-gray-800 rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100 dark:border-gray-700">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Send a Message
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    Fill out the form below and {agent.name} will get back to you within 24 hours.
                  </p>

                  {isSubmitSuccessful ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="mx-auto w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mb-4">
                        <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        Message Sent!
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                      </p>
                      <Button
                        onClick={handleReset}
                        className="mt-6"
                        variant="outline"
                      >
                        Send another message
                      </Button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Name Field */}
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-gray-700 dark:text-gray-300">
                          Full Name <span className="text-red-500">*</span>
                        </Label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <Input
                            id="name"
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="John Doe"
                            className="pl-10"
                            disabled={isSubmitting}
                            required
                          />
                        </div>
                      </div>

                      {/* Email Field */}
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-gray-700 dark:text-gray-300">
                          Email Address <span className="text-red-500">*</span>
                        </Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="john@example.com"
                            className="pl-10"
                            disabled={isSubmitting}
                            required
                          />
                        </div>
                      </div>

                      {/* Phone Field */}
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-gray-700 dark:text-gray-300">
                          Phone Number
                        </Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+1 (555) 123-4567"
                            className="pl-10"
                            disabled={isSubmitting}
                          />
                        </div>
                      </div>

                      {/* Subject Field */}
                      <div className="space-y-2">
                        <Label htmlFor="subject" className="text-gray-700 dark:text-gray-300">
                          Subject <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="subject"
                          type="text"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          placeholder="How can we help you?"
                          disabled={isSubmitting}
                          required
                        />
                      </div>

                      {/* Message Field */}
                      <div className="space-y-2">
                        <Label htmlFor="message" className="text-gray-700 dark:text-gray-300">
                          Message <span className="text-red-500">*</span>
                        </Label>
                        <div className="relative">
                          <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                          <Textarea
                            id="message"
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            placeholder="Tell us more about your inquiry..."
                            rows={6}
                            className="pl-10 resize-none"
                            disabled={isSubmitting}
                            required
                          />
                        </div>
                      </div>

                      {/* Submit Button */}
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                          size="lg"
                        >
                          {isSubmitting ? 'Sending...' : 'Send Message'}
                        </Button>
                      </motion.div>
                    </form>
                  )}
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileNav />
    </>
  );
}
