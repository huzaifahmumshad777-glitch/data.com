import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  ChevronRight, 
  Dumbbell, 
  Users, 
  ShieldCheck, 
  Award,
  Zap,
  Move,
  Search,
  MessageCircle,
  Menu,
  X,
  Instagram,
  Facebook,
  Youtube,
  Quote
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Constants & Data ---

const IMAGES = [
  { url: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAFfETWzIzv6rJn3MCA9demvbWgvLpxU1bQJNClLu-auO-cjxzJzakKo49Uph9DZkUTbTaWdMp-Q-c0UOGYehS2K6bz1UwaPojrNTqrDl9uiFxfJ4v4FdotoDJqWAdAn2lGs7e-Y7Q=w1280-h854-k-no', alt: 'Gym floor with equipment' },
  { url: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAFCCoDJnl8CiM4XSRGAIUeqg_XHLZ5UZR53TI9uN4Iw9hrrWtt4QX8jlR9NGezlLdy7D5v6F46DUTlLAG7-8wo6mbJgQXFm_JdzL_WYTCPp0_LRRbb5e3NpRjiL5dwbVfv5talHUA=w600-h420-k-no', alt: 'Fitness area view' },
  { url: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAHkSIXl0Q7UgOLETNWKB58t-ycWcLE-I3o08iTMOSWo4EV9qWxLPPmar35r2HjdhtZ4DutrK_zEG0wjeMwy_QGVC5rQz3atlc1FS7saMBU8DRk0lThKx2lCKzviQRfi6jkbLku-1w=w3264-h1836-k-no', alt: 'Premium equipment' },
  { url: 'https://lh3.googleusercontent.com/p/AF1QipOF0LKmrs4332AOoYoL6_8WjTmN_TwcCNYxaexO=w6481-h4321-k-no', alt: 'Gym interior showcase' },
  { url: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAHjraJPLnSZ8tKsbWAR-XZAZ_dXpZ1MRlIuoX2z966VJNWhHkYS1uAEZv8IaKiDieDxZp4aQ510xUV6AxZpNw4N-wkxr-5eCs-1twieUtwqByPw0mV3zKf0W-OTlqJi_QFKwskN=w1200-h1600-k-no', alt: 'Locker rooms & facilities' },
  { url: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAHM0JyglMMk06V_dXWuXZ06Phsv1fTnAUrbKMwsS_UBLdMeWC7ZvS-1pXaVhuXSNFOrq57gggQ_QeoTIvgeoCWe9Rlwwdn5YlLcL_gMecCskPPYwH286tKIKr86ZNkbC_nOaeaf=w4608-h2592-k-no', alt: 'Facility walkthrough' }
];

const FEATURES = [
  { icon: <Dumbbell className="w-8 h-8 text-gold" />, title: '60+ Top-Quality Machines', desc: 'Latest fitness equipment for every muscle group.' },
  { icon: <Users className="w-8 h-8 text-gold" />, title: 'Expert Trainers', desc: 'Professional, supportive coaching to guide your journey.' },
  { icon: <ShieldCheck className="w-8 h-8 text-gold" />, title: 'Premium Amenities', desc: 'Locker rooms, showers, steam bath, and sauna.' },
  { icon: <Award className="w-8 h-8 text-gold" />, title: 'Highly Rated', desc: '4.7/5 stars from 600+ happy members on Google.' }
];

const PROGRAMS = [
  { icon: <Dumbbell />, name: 'Weight Training', desc: 'Build strength and muscle with expert guidance.' },
  { icon: <Zap />, name: 'Functional Fitness', desc: 'Dynamic movements for real-world strength.' },
  { icon: <Move />, name: 'Yoga Classes', desc: 'Find your balance and improve flexibility.' },
  { icon: <Users />, name: 'Zumba Classes', desc: 'High-energy dance workouts.' },
  { icon: <Search />, name: 'MMA Training', desc: 'Master combat techniques and discipline.' },
  { icon: <Users />, name: 'Calisthenics', desc: 'Bodyweight training for ultimate control.' },
  { icon: <ShieldCheck />, name: 'Steam & Sauna', desc: 'Post-workout recovery and relaxation.' }
];

const TESTIMONIALS = [
  { text: "Amazing place – good trainers and equipment and friendly atmosphere.", author: "Google Local Guide" },
  { text: "The locker room and shower/sauna facility was clean.", author: "Gym Member" },
  { text: "Trainers are good, steam bath, changing rooms, washrooms.", author: "Fitness Enthusiast" },
  { text: "Clean, well maintained, trainers are really helpful. All equipment is top quality.", author: "Verified Reviewer" }
];

// --- Components ---

const Button = ({ children, primary = false, className = '', ...props }: any) => {
  const baseClasses = "px-6 py-3 rounded-lg font-black transition-all duration-300 flex items-center justify-center gap-2 transform hover:scale-105 active:scale-95 uppercase tracking-tighter text-sm";
  const variants = primary 
    ? "bg-gold text-dark-night hover:bg-gold/90 glow-gold" 
    : "bg-white/10 text-white border border-white/20 hover:bg-white/20 backdrop-blur-sm";
    
  return (
    <button className={`${baseClasses} ${variants} ${className}`} {...props}>
      {children}
    </button>
  );
};

const SectionHeading = ({ children, subtitle, className = '', textLeft = false }: any) => (
  <div className={`${textLeft ? 'text-left' : 'text-center'} mb-12 ${className}`}>
    <motion.h3 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="section-title"
    >
      {children}
    </motion.h3>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-gray-400 max-w-2xl mt-4"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-dark-night text-white font-sans selection:bg-gold selection:text-dark-night">
      {/* --- Navigation --- */}
      <nav className={`fixed top-0 left-0 w-full z-100 transition-all duration-300 ${scrolled ? 'bg-dark-night/95 backdrop-blur-md shadow-2xl py-3 border-b border-white/10' : 'bg-gradient-to-b from-dark-night to-transparent py-6'}`}>
        <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo('hero')}>
            <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
              <span className="text-dark-night font-black text-xl italic">Z</span>
            </div>
            <span className="font-black text-2xl tracking-tighter uppercase italic hidden sm:inline-block">
              Zeus <span className="text-gold">Fitness</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-10 text-xs font-bold uppercase tracking-[0.2em]">
            {['About', 'Programs', 'Gallery', 'Calculator', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollTo(item.toLowerCase())}
                className="transition-colors hover:text-gold text-gray-400"
              >
                {item}
              </button>
            ))}
            <button 
              onClick={() => scrollTo('contact')}
              className="px-6 py-2 bg-white text-dark-night font-bold rounded-full text-[10px] uppercase tracking-wider hover:bg-gold transition-colors"
            >
              Free Trial
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="md:hidden absolute top-0 left-0 w-full h-screen bg-dark-night flex flex-col items-center justify-center gap-8 z-50 px-6 text-center"
            >
              <button className="absolute top-6 right-6" onClick={() => setIsMenuOpen(false)}>
                <X size={32} />
              </button>
              {['About', 'Programs', 'Gallery', 'Calculator', 'Contact'].map((item) => (
                <button 
                  key={item} 
                  onClick={() => scrollTo(item.toLowerCase())}
                  className="text-4xl font-black uppercase italic tracking-tighter hover:text-gold"
                >
                  {item}
                </button>
              ))}
              <Button primary onClick={() => scrollTo('contact')} className="w-full mt-4">Book Free Trial</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* --- Hero Section --- */}
      <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES[0].url} 
            alt="Zeus Fitness Background" 
            className="w-full h-full object-cover brightness-[0.4] mask-gradient"
          />
        </div>

        <div className="container mx-auto px-6 lg:px-12 relative z-10 pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-block px-3 py-1 bg-gold/10 border border-gold/30 rounded-full mb-8">
              <span className="text-gold text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] flex items-center gap-2">
                <Star size={12} fill="currentColor" /> Premium Gym • Mangaluru
              </span>
            </div>
            
            <h1 className="hero-heading mb-8">
              Transform Your <span className="text-gold">Body</span>.<br />
              Transform Your <span className="text-gold">Life</span>.
            </h1>
            
            <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl leading-relaxed font-medium">
              9,000+ sq.ft. of pure strength. Experience Mangaluru's most-recommended fitness destination with 60+ state-of-the-art machines and expert coaching.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <Button primary onClick={() => scrollTo('contact')} className="text-xl px-10 py-5">
                Start Training Today
              </Button>
              <div className="flex flex-col">
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black">Quick Support</p>
                <p className="text-gold font-black text-lg">+91 91649 73777</p>
              </div>
            </div>

            {/* Feature Ribbon */}
            <div className="mt-16 flex flex-wrap gap-10 py-10 border-t border-white/10">
              <div className="flex items-center gap-4">
                <div className="text-4xl font-black text-gold italic">60+</div>
                <div className="text-[10px] uppercase tracking-tighter text-gray-400 font-bold leading-tight">Machines &<br />Equipment</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-4xl font-black text-gold italic">9k</div>
                <div className="text-[10px] uppercase tracking-tighter text-gray-400 font-bold leading-tight">Square Ft.<br />Facility</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-4xl font-black text-gold italic">4.7★</div>
                <div className="text-[10px] uppercase tracking-tighter text-gray-400 font-bold leading-tight">629+ Member<br />Reviews</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- About Section --- */}
      <section id="about" className="py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 -skew-x-12 translate-x-1/4" />
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10">
                <img 
                  src={IMAGES[1].url} 
                  alt="Gym Interior" 
                  className="w-full grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-full h-full border-2 border-gold/20 rounded-3xl -z-0" />
            </motion.div>

            <div>
              <SectionHeading textLeft subtitle="">
                Why Zeus Fitness Club?
              </SectionHeading>
              
              <p className="text-xl text-gray-400 mb-12 leading-relaxed font-light italic">
                "We provide more than just a place to workout. We offer an elite fitness ecosystem 
                designed for those who demand excellence in every rep."
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {FEATURES.map((feature, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card p-6 rounded-2xl hover:bg-white/10 transition-colors"
                  >
                    <div className="mb-4 bg-gold/20 w-12 h-12 rounded-lg flex items-center justify-center">{React.cloneElement(feature.icon as React.ReactElement, { className: 'text-gold' })}</div>
                    <h3 className="font-black text-white mb-2 uppercase italic tracking-tighter">{feature.title}</h3>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-tighter">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Programs Section --- */}
      <section id="programs" className="py-32 bg-black/30">
        <div className="container mx-auto px-6 lg:px-12">
          <SectionHeading subtitle="Target your goals with our elite training programs.">
            Elite Programs
          </SectionHeading>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {PROGRAMS.map((program, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="glass-card p-8 rounded-2xl text-center group cursor-pointer"
              >
                <div className="text-4xl mb-6 transform group-hover:scale-125 transition-transform duration-300">
                  {i === 0 ? '💪' : i === 1 ? '⚡' : i === 2 ? '🧘' : i === 3 ? '🎵' : i === 4 ? '🥊' : i === 5 ? '🤸' : '🧖'}
                </div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white transition-colors group-hover:text-gold">{program.name}</h3>
                <div className="mt-4 h-0.5 w-0 group-hover:w-full bg-gold mx-auto transition-all duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Testimonials --- */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6 lg:px-12">
          <SectionHeading subtitle="The voices of Mangaluru's strongest community.">
            The Zeus Community
          </SectionHeading>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {TESTIMONIALS.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-10 rounded-3xl relative"
              >
                <Quote className="absolute top-6 right-6 text-gold/10" size={64} />
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#ffd700" className="text-gold" />)}
                </div>
                <p className="text-lg italic text-gray-200 mb-8 font-light relative z-10 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center font-black text-dark-night italic">{t.author[0]}</div>
                  <p className="font-black text-xs uppercase tracking-widest text-gold italic">{t.author}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Gallery --- */}
      <section id="gallery" className="py-32 bg-black/40">
        <div className="container mx-auto px-6 lg:px-12">
          <SectionHeading subtitle="Visual walkthrough of Mangaluru's premier strength facility.">
            Gallery Walkthrough
          </SectionHeading>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {IMAGES.map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="relative group overflow-hidden rounded-2xl border border-white/5"
              >
                <img 
                  src={img.url} 
                  alt={img.alt} 
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-dark-night/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-gold text-dark-night p-3 rounded-full"><Search size={20} /></span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- BMR Calculator --- */}
      <section id="calculator" className="py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gold/5 -skew-y-6 translate-y-1/2 -z-0" />
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <SectionHeading subtitle="Calculate your Basal Metabolic Rate to optimize your nutrition.">
            Elite Fitness Tools
          </SectionHeading>

          <div className="max-w-4xl mx-auto glass-card rounded-[2.5rem] overflow-hidden grid md:grid-cols-2">
            <div className="p-8 md:p-12 lg:p-16 space-y-6">
              <h4 className="text-3xl font-black uppercase italic tracking-tighter text-gold">BMR Calculator</h4>
              <p className="text-gray-400 text-sm">Find out how many calories your body burns at rest. Your roadmap to body transformation starts here.</p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black text-gray-500 tracking-widest pl-1">Age</label>
                  <input 
                    type="number" 
                    placeholder="25"
                    id="bmr-age"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-gold outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black text-gray-500 tracking-widest pl-1">Gender</label>
                  <select 
                    id="bmr-gender"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-gold outline-none transition-colors"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black text-gray-500 tracking-widest pl-1">Weight (kg)</label>
                  <input 
                    type="number" 
                    placeholder="70"
                    id="bmr-weight"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-gold outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black text-gray-500 tracking-widest pl-1">Height (cm)</label>
                  <input 
                    type="number" 
                    placeholder="175"
                    id="bmr-height"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-gold outline-none transition-colors"
                  />
                </div>
              </div>

              <Button 
                primary 
                className="w-full shadow-2xl"
                onClick={() => {
                  const weight = parseFloat((document.getElementById('bmr-weight') as HTMLInputElement).value);
                  const height = parseFloat((document.getElementById('bmr-height') as HTMLInputElement).value);
                  const age = parseFloat((document.getElementById('bmr-age') as HTMLInputElement).value);
                  const gender = (document.getElementById('bmr-gender') as HTMLSelectElement).value;

                  if (weight && height && age) {
                    let bmr = 0;
                    if (gender === 'male') {
                      bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
                    } else {
                      bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
                    }
                    alert(`Your BMR is approximately ${Math.round(bmr)} calories/day.`);
                  } else {
                    alert('Please fill in all fields.');
                  }
                }}
              >
                Calculate Now
              </Button>
            </div>
            
            <div className="bg-gold p-8 md:p-12 lg:p-16 flex flex-col justify-center items-center text-center text-dark-night">
              <div className="w-20 h-20 bg-dark-night/10 rounded-full flex items-center justify-center mb-6">
                <Zap size={40} className="text-dark-night" />
              </div>
              <h5 className="text-2xl font-black uppercase italic tracking-tighter mb-4">Why BMR Matters?</h5>
              <p className="font-bold text-dark-night/70 leading-relaxed max-w-xs mx-auto">
                Understanding your BMR is critical for setting realistic caloric goals. Our trainers use this data to build your personalized plate.
              </p>
              <div className="mt-8 flex gap-2">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Location & Contact --- */}
      <section id="contact" className="py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-20">
            <div className="glass-card p-8 md:p-12 rounded-[2rem] h-fit">
              <SectionHeading textLeft subtitle="Start your journey with a one-on-one session." className="!mb-8">
                Claim Your Free Pass
              </SectionHeading>

              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Lead submitted successfully! Our team will contact you shortly.'); }}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black text-gray-500 tracking-widest pl-1">Full Name</label>
                    <input type="text" placeholder="John Doe" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-gold outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black text-gray-500 tracking-widest pl-1">Phone Number</label>
                    <input type="tel" placeholder="+91 00000 00000" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-gold outline-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black text-gray-500 tracking-widest pl-1">Primary Fitness Goal</label>
                  <select required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-gold outline-none appearance-none">
                    <option value="" disabled selected>Select your goal</option>
                    <option value="weight-loss">Weight Loss</option>
                    <option value="muscle-gain">Muscle Gain</option>
                    <option value="toning">Toning & Fitness</option>
                    <option value="strength">Strength Training</option>
                  </select>
                </div>
                <Button primary type="submit" className="w-full !py-4 mt-4">
                  Book Free Session Now
                </Button>
                <p className="text-center text-[10px] text-gray-600 uppercase tracking-widest mt-4">No obligation • 100% Free Trial</p>
              </form>
            </div>

            <div className="space-y-8">
              <div className="glass-card p-10 rounded-[2rem] relative overflow-hidden border-gold/20">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-bl-full -z-0" />
                <div className="relative z-10 space-y-8">
                  <div className="flex gap-6">
                    <div className="w-14 h-14 bg-gold rounded-2xl flex items-center justify-center text-dark-night shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-widest font-black text-gray-500 mb-2">Location</h4>
                      <p className="text-lg text-gray-200 leading-snug font-bold">
                        3rd Floor, Times Square Building, Shivbagh Road, Mangaluru
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="w-14 h-14 bg-gold rounded-2xl flex items-center justify-center text-dark-night shrink-0">
                      <Clock size={24} />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xs uppercase tracking-widest font-black text-gray-500 mb-2">Training Hours</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm text-gray-400 font-bold uppercase tracking-tighter">
                        <div>MON – SAT</div>
                        <div className="text-gold">5:30 AM – 10 PM</div>
                        <div>SUNDAY</div>
                        <div className="text-gold">5:30 AM – 10 PM</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="h-[400px] rounded-[2rem] overflow-hidden border-8 border-white/5 shadow-2xl relative">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.3787754388435!2d74.85722861482061!3d12.880331090915993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba35a3965555555%3A0x9330a6e3e5af2113!2sZeus%20Fitness%20Club!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin" 
                  className="absolute inset-0 w-full h-full grayscale brightness-75 invert hue-rotate-180"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-black py-20 border-t border-white/5">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
              <span className="text-dark-night font-black text-2xl italic">Z</span>
            </div>
            <span className="font-black text-3xl tracking-tighter uppercase italic">
              Zeus <span className="text-gold">Fitness</span>
            </span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-10 mb-16 text-xs font-black uppercase tracking-[0.3em] text-gray-500">
            {['About', 'Programs', 'Gallery', 'Calculator', 'Contact'].map(item => (
              <button key={item} onClick={() => scrollTo(item.toLowerCase())} className="hover:text-gold transition-colors">{item}</button>
            ))}
          </div>

          <div className="flex justify-center gap-6 mb-12">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="text-white/20 hover:text-gold transition-colors"><Icon size={24} /></a>
            ))}
          </div>

          <p className="text-[10px] uppercase font-black tracking-widest text-gray-700">
            © {new Date().getFullYear()} Zeus Fitness Club Mangaluru. All Rights Reserved.
          </p>
        </div>
      </footer>

      {/* --- Floating WhatsApp --- */}
      <button 
        onClick={() => window.open('https://wa.me/919164973777')}
        className="fixed bottom-24 right-6 md:bottom-10 md:right-10 z-100 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 group"
        aria-label="WhatsApp Us"
      >
        <MessageCircle size={32} />
        <span className="absolute right-full mr-4 bg-white text-dark-night px-4 py-2 rounded-lg shadow-xl font-black text-[10px] uppercase tracking-widest italic whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Elite Support Online
        </span>
      </button>

      {/* --- Sticky CTA for Mobile --- */}
      <div className="md:hidden fixed bottom-2 left-0 w-full p-4 z-100">
        <div className="absolute inset-0 bg-gradient-to-t from-dark-night to-transparent -z-10" />
        <Button primary onClick={() => scrollTo('contact')} className="w-full shadow-[0_0_30px_rgba(255,215,0,0.3)] !py-5">
          Start Your Transformation 
        </Button>
      </div>
    </div>
  );
}
