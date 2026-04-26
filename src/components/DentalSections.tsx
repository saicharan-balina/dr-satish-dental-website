/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Calendar, Menu, X, Instagram, Facebook, Twitter, MapPin, Mail, ChevronRight, Star, Clock, User, MessageSquare } from 'lucide-react';
import { useState } from 'react';

const BookingModal = ({ onClose }: { onClose: () => void }) => {
  const [form, setForm] = useState({ name: '', phone: '', service: '', date: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const services = [
    'Root Canal Treatment', 'Dental Implants', 'Veneers & Crowns',
    'Laser Dentistry', 'Teeth Whitening', 'Teeth Cleaning',
    'Dental X-Ray', 'Pediatric Dentistry', 'Emergency Dental Care', 'Other'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-primary/60 backdrop-blur-sm"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 30 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-brand-primary px-10 pt-10 pb-8 relative">
            <button
              onClick={onClose}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <X size={18} />
            </button>
            <div className="w-8 h-8 rounded-full bg-brand-accent flex items-center justify-center text-white italic font-display text-lg mb-4">S</div>
            <h2 className="text-white text-3xl font-display font-light leading-tight">Book an <span className="italic">Appointment</span></h2>
            <p className="text-white/50 text-xs font-sans uppercase tracking-widest mt-2">Dr. Satish Dentist • Kukatpally</p>
          </div>

          {/* Body */}
          <div className="px-10 py-8">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 rounded-full bg-brand-accent/10 flex items-center justify-center mx-auto mb-6">
                  <Star size={28} className="text-brand-accent" fill="currentColor" />
                </div>
                <h3 className="text-2xl font-display italic mb-2">Request Received!</h3>
                <p className="text-gray-400 text-sm mb-2">We'll call you back to confirm your appointment.</p>
                <p className="text-brand-accent font-bold text-sm tracking-wider">099089 83851</p>
                <button
                  onClick={onClose}
                  className="mt-8 bg-brand-primary text-white px-10 py-3 rounded-full text-xs font-bold uppercase tracking-widest"
                >
                  Close
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div className="relative">
                  <User size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Your Full Name"
                    required
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-brand-primary/10 bg-brand-muted text-sm focus:outline-none focus:border-brand-accent transition-colors"
                  />
                </div>
                {/* Phone */}
                <div className="relative">
                  <Phone size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    required
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-brand-primary/10 bg-brand-muted text-sm focus:outline-none focus:border-brand-accent transition-colors"
                  />
                </div>
                {/* Service */}
                <div className="relative">
                  <select
                    required
                    value={form.service}
                    onChange={e => setForm({ ...form, service: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-2xl border border-brand-primary/10 bg-brand-muted text-sm focus:outline-none focus:border-brand-accent transition-colors appearance-none"
                  >
                    <option value="">Select a Service</option>
                    {services.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                {/* Date */}
                <div className="relative">
                  <Clock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={form.date}
                    onChange={e => setForm({ ...form, date: e.target.value })}
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-brand-primary/10 bg-brand-muted text-sm focus:outline-none focus:border-brand-accent transition-colors"
                  />
                </div>
                {/* Message */}
                <div className="relative">
                  <MessageSquare size={15} className="absolute left-4 top-4 text-gray-400" />
                  <textarea
                    placeholder="Any specific concerns? (optional)"
                    rows={3}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-brand-primary/10 bg-brand-muted text-sm focus:outline-none focus:border-brand-accent transition-colors resize-none"
                  />
                </div>
                {/* Submit */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-brand-primary text-white py-4 rounded-2xl text-sm font-bold uppercase tracking-widest shadow-lg"
                >
                  Confirm Appointment
                </motion.button>
                <p className="text-center text-xs text-gray-400">Or call us directly: <a href="tel:09908983851" className="text-brand-accent font-bold">099089 83851</a></p>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-muted/80 backdrop-blur-xl border-b border-brand-primary/5 h-20 px-6 md:px-12 flex items-center justify-between">
      {showModal && <BookingModal onClose={() => setShowModal(false)} />}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-brand-accent flex items-center justify-center text-white italic font-display text-lg">S</div>
        <span className="font-display text-2xl font-medium tracking-tight">Dr. Satish Dentist</span>
      </div>

      <div className="hidden md:flex items-center gap-12">
        {['Services', 'About', 'Gallery', 'Reviews', 'Contact'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="text-xs uppercase tracking-[0.2em] font-semibold hover:text-brand-accent transition-colors">
            {item}
          </a>
        ))}
        <motion.a
          href="tel:09908983851"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-brand-primary text-brand-muted px-8 py-3 rounded-full text-xs uppercase tracking-widest font-bold shadow-xl shadow-brand-primary/10"
        >
          Call Now
        </motion.a>
      </div>

      <button className="md:hidden text-brand-primary" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-20 left-0 right-0 bg-brand-muted p-10 flex flex-col gap-8 md:hidden shadow-2xl border-b border-brand-primary/5 h-screen"
        >
          {['Services', 'About', 'Gallery', 'Reviews', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-4xl font-display font-light">
              {item}
            </a>
          ))}
          <a href="tel:09908983851" className="bg-brand-primary text-brand-muted px-8 py-5 rounded-2xl text-lg font-bold uppercase tracking-widest text-center">
            Book Appointment
          </a>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
    {showModal && <BookingModal onClose={() => setShowModal(false)} />}
    <section className="relative min-h-[90vh] flex items-center pt-20 pb-20 px-6 md:px-12 overflow-hidden bg-brand-muted">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="z-10 text-left"
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="w-12 h-px bg-brand-accent"></span>
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-brand-accent">Trusted for 25+ Years • Kukatpally</span>
          </div>
          <h1 className="text-6xl md:text-8xl lg:text-9xl mb-8 leading-[0.85] font-light">
            Exceptional <br /> 
            <span className="italic font-normal">Care for</span> <br />
            Every Smile.
          </h1>
          <p className="text-brand-accent text-xl md:text-2xl max-w-md mb-12 font-display italic leading-relaxed opacity-80">
            A legacy of precision and comfort in Hyderabad's premier dental sanctuary.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              onClick={() => setShowModal(true)}
              className="bg-brand-accent text-white px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest shadow-2xl shadow-brand-accent/20"
            >
              Book Appointment
            </motion.button>
            <button
              onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
              className="group flex items-center gap-4 text-xs font-bold uppercase tracking-widest border-b border-transparent hover:border-brand-primary transition-all pb-1 translate-y-2"
            >
              View Our Work <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="mt-16 flex items-center gap-8">
            <div className="flex items-center gap-2">
               <div className="flex text-yellow-500">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
               </div>
               <span className="text-xs font-bold tracking-widest uppercase opacity-60">5.0 Rating</span>
            </div>
            <div className="h-4 w-px bg-brand-primary/10"></div>
            <div className="text-xs font-bold tracking-widest uppercase opacity-60">15,000+ Smiles Crafted</div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="rounded-full overflow-hidden aspect-square bg-brand-primary/5 shadow-2xl relative z-10">
            <img 
              src="/reception.png" 
              alt="Dr. Satish Dentist Reception" 
              className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-1000"
            />
          </div>
          <div className="absolute top-1/2 -left-12 -translate-y-1/2 z-20 hidden xl:block text-left">
            <div className="bg-white/90 backdrop-blur p-8 rounded-3xl shadow-xl max-w-[240px]">
              <p className="font-display text-3xl mb-2 italic">"Patient first"</p>
              <p className="text-xs text-gray-500 leading-relaxed uppercase tracking-wider">Experienced, precise, and committed to your long-term oral health.</p>
            </div>
          </div>
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-accent/10 rounded-full blur-3xl -z-10" />
        </motion.div>
      </div>
    </section>
    </>
  );
};

const Services = () => {
  const services = [
    {
      title: "Root Canal Treatment",
      desc: "Advanced endodontic care using pain-free techniques and modern equipment.",
      num: "01",
      img: "/dental-chair.png"
    },
    {
      title: "Dental Implants",
      desc: "Permanent, functional solutions for missing teeth with a 25-year expertise lens.",
      num: "02",
      img: "/xray-machine.png"
    },
    {
      title: "Veneers & Crowns",
      desc: "High-quality aesthetic restoration for a natural and confident smile transformation.",
      num: "03",
      img: "/dental-chair.png"
    },
    {
      title: "Laser Dentistry",
      desc: "Modern, minimally invasive treatments for faster healing and maximum comfort.",
      num: "04",
      img: "/xray-machine.png"
    }
  ];

  const fullList = [
    "Teeth Cleaning", "Check-ups", "X-ray", "Teeth Whitening", 
    "Teeth Reshaping", "Veneers & Crowns", "Fillings & Sealants", 
    "Bonding", "Dentures & Bridges", "Dental Implants", 
    "Root Canal Treatment", "Oral Surgery", "Laser Dentistry", 
    "Pediatric Dentistry", "Emergency Dental Care", "Mouth Guards", "Online Dentist Booking"
  ];

  return (
    <section id="services" className="py-32 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-24 items-end">
          <div className="text-left">
            <h2 className="text-5xl md:text-7xl mb-8 leading-tight">Comprehensive <br /><span className="italic text-brand-accent">Excellence.</span></h2>
            <div className="w-20 h-px bg-brand-accent mb-8"></div>
          </div>
          <p className="text-gray-500 text-xl font-display leading-relaxed italic border-l border-brand-accent/30 pl-10 text-left">
            Offering a full spectrum of dental solutions tailored to the unique needs of every generation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
          {services.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group flex flex-col md:flex-row gap-8 items-center text-left"
            >
              <div className="w-full md:w-1/2 aspect-square rounded-full overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 shadow-lg">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              </div>
              <div className="w-full md:w-1/2">
                <span className="text-xs font-bold text-brand-accent mb-4 block tracking-[0.3em] font-sans">{item.num}</span>
                <h3 className="text-3xl mb-4 font-display">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{item.desc}</p>
                <div className="h-px bg-brand-primary/10 w-full group-hover:bg-brand-accent transition-colors"></div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="bg-brand-muted p-12 rounded-[3rem] text-left">
          <p className="text-xs uppercase tracking-[0.4em] font-bold text-brand-accent mb-10">Our Full Service Suite</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-6 gap-x-12">
            {fullList.map((service, i) => (
              <div key={i} className="flex items-center gap-3 text-sm font-medium text-brand-primary/70">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-accent"></div>
                {service}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    "/reception.png",
    "/corridor.png",
    "/building.png",
    "/dental-chair.png"
  ];

  return (
    <section id="gallery" className="py-32 px-6 md:px-12 bg-brand-muted flex flex-col items-center">
      <div className="text-center mb-20 max-w-2xl">
        <h2 className="text-5xl md:text-7xl mb-6 italic hover:">The Clinic.</h2>
        <p className="text-xs uppercase tracking-[0.4em] font-bold text-brand-accent">Modern Equipment • Sterile Environment</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-7xl">
        {images.map((img, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ scale: 0.98 }}
            className="overflow-hidden shadow-2xl relative aspect-square rounded-full"
          >
            <img src={img} alt="Clinic Interior" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Reviews = () => {
  const reviews = [
    { text: "Doctor is very cool and gave us best treatment.", stars: 5 },
    { text: "Very reasonable pricing and best in service.", stars: 5 },
    { text: "Highly recommended for quality dental care.", stars: 5 }
  ];

  return (
    <section id="reviews" className="py-32 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-xs font-bold text-brand-accent tracking-[0.4em] uppercase mb-4 block">72+ Verified Reviews</span>
          <h2 className="text-5xl md:text-7xl font-display font-light">Trusted by <span className="italic">thousands</span> of patients.</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {reviews.map((rev, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-brand-muted p-12 rounded-[3rem] text-left border border-brand-primary/5 hover:border-brand-accent transition-colors group"
            >
              <div className="flex text-yellow-500 mb-8">
                {[...Array(rev.stars)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-2xl font-display italic leading-relaxed mb-8 group-hover:text-brand-primary transition-colors">“{rev.text}”</p>
              <div className="w-10 h-px bg-brand-accent"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Leadership = () => {
  return (
    <section id="about" className="py-32 px-6 md:px-12 bg-white border-t border-brand-primary/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="relative">
          <div className="rounded-full overflow-hidden aspect-square shadow-2xl relative z-10 bg-brand-muted">
            <img 
              src="/doctor.png" 
              alt="Dr. Satish Kumar" 
              className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-1000"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 w-48 h-48 border border-brand-accent/20 rounded-full -z-10" />
          <div className="absolute top-1/2 -right-10 w-20 h-px bg-brand-accent" />
        </div>

        <div className="text-left">
          <span className="text-xs font-bold text-brand-accent mb-6 block tracking-[0.4em] uppercase font-sans">Principal Dentist</span>
          <h2 className="text-5xl md:text-7xl mb-10 leading-tight">Dr. Satish Kumar <br /><span className="text-2xl font-display italic font-light text-gray-400">25+ Years Experience</span></h2>
          <div className="space-y-8 text-gray-500 text-lg leading-relaxed font-light">
            <p>
               A highly experienced dental professional with over 25+ years of expertise in delivering advanced and reliable dental care. Having treated more than 15,000 patients, he is known for his patient-friendly approach.
            </p>
            <p>
              He focuses on providing comfortable, effective, and modern dental solutions tailored to each patient’s needs with precision in treatment and commitment to long-term oral health.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-12 border-t border-brand-primary/5 pt-12">
            <div>
              <p className="text-brand-primary text-4xl mb-2 font-display italic">15,000+</p>
              <p className="text-gray-400 text-xs uppercase tracking-widest font-bold">Happy Patients</p>
            </div>
            <div>
              <p className="text-brand-primary text-4xl mb-2 font-display italic">5.0</p>
              <p className="text-gray-400 text-xs uppercase tracking-widest font-bold">Star Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Booking = () => {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 bg-brand-muted relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <h2 className="text-6xl md:text-8xl mb-12 leading-tight">Experience <br /><span className="italic text-brand-accent">painless care.</span></h2>
        
        <div className="bg-white p-10 md:p-20 rounded-[4rem] shadow-2xl border border-brand-primary/5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-20 text-left">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] font-bold text-brand-accent mb-6 font-sans">Contact Details</p>
              <div className="space-y-4">
                <a href="tel:09908983851" className="flex items-center gap-4 text-2xl font-display group">
                  <Phone size={20} className="text-brand-accent group-hover:scale-110 transition-transform" />
                  099089 83851
                </a>
                <p className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-green-600">
                  <div className="w-2 h-2 rounded-full bg-green-600 animate-pulse"></div>
                  Open Now (Until 8 PM)
                </p>
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] font-bold text-brand-accent mb-6 font-sans">Primary Clinic</p>
              <a 
                href="https://www.google.com/maps/dir//Dr.+Satish+Dentist+%7C+Kukatpally,+1St+Floor,+Mahalakshmi+Pinnacle,+HIG+476,+Kukatpally+Housing+Board+Colony,+K+P+H+B+Phase+6,+Kukatpally,+Hyderabad,+Telangana+500085/@17.3146112,78.5874944,14z/data=!3m1!4b1!4m8!4m7!1m0!1m5!1m1!1s0x3bcb918c1df737f3:0x92690f6686f62e21!2m2!1d78.390387!2d17.4874291"
                target="_blank"
                rel="noreferrer"
                className="text-xl font-display flex gap-4 leading-relaxed group hover:text-brand-accent transition-colors"
              >
                <MapPin size={24} className="text-brand-accent shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                <span>
                  1st Floor, Mahalakshmi's Pinnacle<br/>HIG 476, KPHB Phase 6<br/>Kukatpally, Telangana 500085
                </span>
              </a>
              <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mt-4 ml-10 italic">
                Beside KS Bakery Lane, JNTU - Hitec City Road
              </p>
            </div>
          </div>

          <motion.a
            href="tel:09908983851"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-brand-primary text-brand-muted py-8 rounded-[2rem] text-2xl font-display italic tracking-wide shadow-2xl flex items-center justify-center"
          >
            Call to Book Appointment
          </motion.a>
        </div>
      </div>
      
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-accent/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-primary text-white py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-20">
        <div className="max-w-xs text-left">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-full bg-brand-accent flex items-center justify-center text-white italic font-display text-lg">S</div>
            <span className="font-display text-2xl font-medium tracking-tight">Dr. Satish Dentist</span>
          </div>
          <p className="text-gray-400 text-xs leading-relaxed uppercase tracking-widest font-sans font-medium">Delivering high-quality treatments with experience, precision, and patient comfort.</p>
        </div>
        
        <div className="flex gap-20 flex-wrap text-left">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] font-bold text-brand-accent mb-8 font-sans">Menu</p>
            <ul className="space-y-4 text-sm font-light tracking-wide">
              <li><a href="#services" className="hover:text-brand-accent transition-colors">Treatments</a></li>
              <li><a href="#about" className="hover:text-brand-accent transition-colors">Dr. Satish Kumar</a></li>
              <li><a href="#contact" className="hover:text-brand-accent transition-colors">Clinic Location</a></li>
              <li><a href="#reviews" className="hover:text-brand-accent transition-colors">Patient Reviews</a></li>
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] font-bold text-brand-accent mb-8 font-sans">Kukatpally Clinic</p>
            <ul className="space-y-4 text-sm font-light tracking-wide text-gray-400">
              <li>Mon — Sat: 10:00 - 20:00</li>
              <li>Sun: Check Availability</li>
              <li><a href="tel:09908983851" className="text-brand-accent font-bold mt-2 hover:text-white transition-colors">099089 83851</a></li>
              <li>
                <a
                  href="https://www.google.com/maps/dir//Dr.+Satish+Dentist+%7C+Kukatpally,+1St+Floor,+Mahalakshmi+Pinnacle,+HIG+476,+Kukatpally+Housing+Board+Colony,+K+P+H+B+Phase+6,+Kukatpally,+Hyderabad,+Telangana+500085/@17.3146112,78.5874944,14z"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brand-accent transition-colors leading-relaxed block"
                >
                  HIG 476, KPHB Phase 6,<br />Kukatpally, Hyderabad
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-32 pt-10 border-t border-white/10 text-[10px] uppercase tracking-[0.4em] text-gray-600 font-bold flex justify-between flex-wrap gap-4">
        <p>© 2026 Dr. Satish Dentist • Kukatpally, Hyderabad</p>
        <p>Providing Trust Since 1999</p>
      </div>
    </footer>
  );
};

export { Navbar, Hero, Services, Gallery, Reviews, Leadership as About, Booking, Footer };
