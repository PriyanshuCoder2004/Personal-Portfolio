import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../components/SocialIcons';
import { portfolioData } from '../data/portfolioData';
import confetti from 'canvas-confetti';

export default function Contact() {
  const { email, github, linkedin } = portfolioData.personal;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for that field on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API request/submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Trigger canvas confetti explosion!
      confetti({
        particleCount: 150,
        spread: 80,
        colors: ['#00f2fe', '#a100ff', '#4facfe'],
        origin: { y: 0.6 }
      });

      // Reset form after a delay
      setTimeout(() => {
        setSubmitSuccess(false);
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 5000);
    }, 1800);
  };

  return (
    <section id="contact" className="relative py-24 bg-darkBg overflow-hidden border-t border-white/[0.03] bg-grid-lines">
      {/* Decorative radial glows */}
      <div className="absolute top-[30%] left-[-15%] h-[400px] w-[400px] rounded-full bg-neonPurple/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-15%] h-[400px] w-[400px] rounded-full bg-neonCyan/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-extrabold text-white tracking-tight"
          >
            Get In <span className="gradient-text-purple-blue">Touch</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-neonPurple to-neonCyan mx-auto mt-4 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="mb-8 lg:mb-0">
              <h3 className="text-2xl font-bold text-white mb-6">Let's build something cool!</h3>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-8">
                I'm currently open to full-time opportunities, internships, and collaborative freelance roles. Whether you have a project idea, a job opening, or just want to say hi, feel free to send a message!
              </p>

              {/* Direct email card */}
              <div className="glass-card p-6 rounded-2xl border border-white/[0.05] flex items-center gap-4 mb-6 hover:border-neonCyan/20 transition-all">
                <div className="p-3.5 rounded-xl bg-neonCyan/10 border border-neonCyan/20">
                  <Mail className="text-neonCyan" size={24} />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-0.5">Email Me Directly</span>
                  <a href={`mailto:${email}`} className="text-sm font-semibold text-white hover:text-neonCyan transition-colors">
                    {email}
                  </a>
                </div>
              </div>
            </div>

            {/* Social Connection Row */}
            <div>
              <h4 className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-4">Follow My Work</h4>
              <div className="flex gap-4">
                {[
                  { icon: <Github size={20} />, href: github, color: 'hover:text-white hover:border-white/40 hover:bg-white/5' },
                  { icon: <Linkedin size={20} />, href: linkedin, color: 'hover:text-neonCyan hover:border-neonCyan/30 hover:bg-neonCyan/5' }
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`p-3 rounded-xl bg-white/[0.02] border border-white/10 text-gray-400 transition-all duration-300 ${social.color}`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 rounded-2xl border border-white/[0.05] space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="relative">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white/[0.02] border text-sm text-white focus:outline-none transition-all ${
                      errors.name 
                        ? 'border-red-500/50 focus:border-red-500/80 focus:shadow-[0_0_10px_rgba(239,68,68,0.2)]' 
                        : 'border-white/10 focus:border-neonCyan/80 focus:shadow-[0_0_10px_rgba(0,242,254,0.15)]'
                    }`}
                    placeholder="Enter your name"
                  />
                  {errors.name && (
                    <span className="text-red-400 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.name}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className="relative">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white/[0.02] border text-sm text-white focus:outline-none transition-all ${
                      errors.email 
                        ? 'border-red-500/50 focus:border-red-500/80 focus:shadow-[0_0_10px_rgba(239,68,68,0.2)]' 
                        : 'border-white/10 focus:border-neonCyan/80 focus:shadow-[0_0_10px_rgba(0,242,254,0.15)]'
                    }`}
                    placeholder="Enter your email"
                  />
                  {errors.email && (
                    <span className="text-red-400 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.email}
                    </span>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="relative">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-xl bg-white/[0.02] border text-sm text-white focus:outline-none transition-all ${
                    errors.subject 
                      ? 'border-red-500/50 focus:border-red-500/80 focus:shadow-[0_0_10px_rgba(239,68,68,0.2)]' 
                      : 'border-white/10 focus:border-neonCyan/80 focus:shadow-[0_0_10px_rgba(0,242,254,0.15)]'
                  }`}
                  placeholder="Subject of discussion"
                />
                {errors.subject && (
                  <span className="text-red-400 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.subject}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="relative">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Message</label>
                <textarea
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-xl bg-white/[0.02] border text-sm text-white focus:outline-none resize-none transition-all ${
                    errors.message 
                      ? 'border-red-500/50 focus:border-red-500/80 focus:shadow-[0_0_10px_rgba(239,68,68,0.2)]' 
                      : 'border-white/10 focus:border-neonCyan/80 focus:shadow-[0_0_10px_rgba(0,242,254,0.15)]'
                  }`}
                  placeholder="Tell me more about your requirements..."
                />
                {errors.message && (
                  <span className="text-red-400 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.message}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl bg-gradient-to-r from-neonPurple to-neonBlue text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(161,0,255,0.4)] disabled:opacity-50 disabled:hover:scale-100 cursor-pointer"
              >
                {isSubmitting ? (
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>

              {/* Success Notification Alert */}
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400"
                  >
                    <CheckCircle2 size={18} />
                    <div>
                      <span className="text-sm font-bold block">Message Sent Successfully!</span>
                      <span className="text-xs opacity-80">I will get back to you within 24 hours.</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
