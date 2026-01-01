import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Palette, 
  Code, 
  Smartphone,
  Globe,
  Sparkles,
  Mail,
  MessageCircle,
  Menu,
  X,
  ArrowRight,
  Check
} from 'lucide-react';

const Home: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const services = [
    {
      icon: <Code className="h-8 w-8" />,
      title: 'Web Applications',
      description: 'Custom web apps built with modern frameworks like React, Vue, and Next.js for seamless user experiences.',
      features: ['React & TypeScript', 'API Integration', 'Real-time Features']
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive interfaces designed with users in mind. From wireframes to polished designs.',
      features: ['Figma Design', 'Responsive Layouts', 'User Research']
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Performance Optimization',
      description: 'Lightning-fast websites optimized for speed, SEO, and conversions. Every millisecond matters.',
      features: ['Speed Optimization', 'SEO Best Practices', 'Core Web Vitals']
    },
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: 'Responsive Development',
      description: 'Mobile-first designs that look stunning on every device, from smartphones to desktop screens.',
      features: ['Mobile-First', 'Cross-Browser', 'Touch Optimized']
    }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#121212] to-[#1a1a1a]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#121212]/80 backdrop-blur-lg border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-2"
            >
              <Globe className="h-7 w-7 text-[#00CFFF]" />
              <span className="text-2xl font-bold bg-gradient-to-r from-[#00CFFF] to-[#7B61FF] bg-clip-text text-transparent">
                QuickBoost
              </span>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('about')} className="text-[#E0E0E0] hover:text-[#00CFFF] transition-colors font-medium">
                About
              </button>
              <button onClick={() => scrollToSection('services')} className="text-[#E0E0E0] hover:text-[#00CFFF] transition-colors font-medium">
                Services
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-[#E0E0E0] hover:text-[#00CFFF] transition-colors font-medium">
                Contact
              </button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('contact')}
                className="bg-gradient-to-r from-[#00CFFF] to-[#7B61FF] text-white px-6 py-2.5 rounded-full font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all"
              >
                Get Started
              </motion.button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-[#E0E0E0] hover:text-[#00CFFF] transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden py-4 space-y-4"
            >
              <button onClick={() => scrollToSection('about')} className="block w-full text-left text-[#E0E0E0] hover:text-[#00CFFF] transition-colors font-medium py-2">
                About
              </button>
              <button onClick={() => scrollToSection('services')} className="block w-full text-left text-[#E0E0E0] hover:text-[#00CFFF] transition-colors font-medium py-2">
                Services
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left text-[#E0E0E0] hover:text-[#00CFFF] transition-colors font-medium py-2">
                Contact
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full bg-gradient-to-r from-[#00CFFF] to-[#7B61FF] text-white px-6 py-2.5 rounded-full font-semibold"
              >
                Get Started
              </button>
            </motion.nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-20 left-10 w-72 h-72 bg-[#00CFFF]/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [90, 0, 90],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute bottom-20 right-10 w-96 h-96 bg-[#7B61FF]/10 rounded-full blur-3xl"
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center bg-gradient-to-r from-[#00CFFF]/20 to-[#7B61FF]/20 text-[#00CFFF] px-4 py-2 rounded-full text-sm font-medium mb-6 border border-[#00CFFF]/30"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Web Development Agency
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#E0E0E0] mb-6 leading-tight"
            >
              Build Digital Experiences
              <span className="block mt-2">
                That <span className="bg-gradient-to-r from-[#00CFFF] to-[#7B61FF] bg-clip-text text-transparent">Matter</span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg sm:text-xl text-[#A0A0A0] mb-10 max-w-3xl mx-auto leading-relaxed"
            >
              We craft beautiful, high-performance web applications that drive results. 
              From concept to deployment, we bring your vision to life with cutting-edge technology.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('contact')}
                className="group bg-gradient-to-r from-[#00CFFF] to-[#7B61FF] text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl hover:shadow-cyan-500/30 transition-all flex items-center space-x-2"
              >
                <span>Let's Build Together</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('services')}
                className="bg-white/5 backdrop-blur-sm border border-white/10 text-[#E0E0E0] px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all"
              >
                View Services
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#1E1E1E]/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-[#E0E0E0] mb-6">
              About <span className="text-gradient">QuickBoost</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#00CFFF] to-[#7B61FF] mx-auto mb-8 rounded-full"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#E0E0E0] mb-4">
                We Turn Ideas Into Reality
              </h3>
              <p className="text-lg text-[#A0A0A0] mb-6 leading-relaxed">
                QuickBoost is a modern web development agency passionate about creating 
                exceptional digital experiences. We combine technical expertise with creative 
                design to deliver solutions that exceed expectations.
              </p>
              <p className="text-lg text-[#A0A0A0] leading-relaxed">
                Our approach is simple: understand your goals, design with purpose, and 
                build with precision. Whether you need a sleek portfolio, a powerful web app, 
                or a complete digital transformation, we've got you covered.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { icon: <Zap className="h-5 w-5" />, title: 'Fast Development', desc: 'Quick turnaround without compromising quality' },
                { icon: <Code className="h-5 w-5" />, title: 'Modern Stack', desc: 'Latest technologies and best practices' },
                { icon: <Sparkles className="h-5 w-5" />, title: 'Pixel Perfect', desc: 'Attention to every detail' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-start space-x-4 bg-white/5 backdrop-blur-sm border border-white/10 p-4 rounded-xl hover:bg-white/10 transition-all"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-r from-[#00CFFF] to-[#7B61FF] rounded-lg flex items-center justify-center text-white">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#E0E0E0] mb-1">{item.title}</h4>
                    <p className="text-[#A0A0A0] text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-[#E0E0E0] mb-6">
              Our <span className="text-gradient">Services</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#00CFFF] to-[#7B61FF] mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-[#A0A0A0] max-w-2xl mx-auto">
              Comprehensive web development solutions tailored to your needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group bg-gradient-to-br from-[#1E1E1E] to-[#2A2A2A] border border-white/10 rounded-2xl p-8 hover:border-[#00CFFF]/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10"
              >
                <div className="w-14 h-14 bg-gradient-to-r from-[#00CFFF] to-[#7B61FF] rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-[#E0E0E0] mb-3">
                  {service.title}
                </h3>
                
                <p className="text-[#A0A0A0] mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-2">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center space-x-2 text-sm text-[#A0A0A0]">
                      <Check className="h-4 w-4 text-[#00CFFF]" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#1E1E1E]/30">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-[#E0E0E0] mb-6">
              Let's <span className="text-gradient">Connect</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#00CFFF] to-[#7B61FF] mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-[#A0A0A0] max-w-2xl mx-auto">
              Ready to start your project? Get in touch with us today and let's build something amazing together.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid md:grid-cols-2 gap-6"
          >
            <motion.a
              href="https://wa.me/6263288522"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white rounded-2xl p-8 hover:shadow-xl hover:shadow-green-500/30 transition-all duration-300"
            >
              <MessageCircle className="h-12 w-12 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold mb-2">WhatsApp</h3>
              <p className="text-white/80 mb-4">Chat with us instantly</p>
              <div className="text-lg font-mono">+62 6328 8522</div>
            </motion.a>

            <motion.a
              href="mailto:aaryaveersharma16@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group bg-gradient-to-br from-[#EA4335] to-[#C5221F] text-white rounded-2xl p-8 hover:shadow-xl hover:shadow-red-500/30 transition-all duration-300"
            >
              <Mail className="h-12 w-12 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold mb-2">Email</h3>
              <p className="text-white/80 mb-4">Send us a message</p>
              <div className="text-sm font-mono break-all">aaryaveersharma16@gmail.com</div>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#121212] border-t border-white/5 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Globe className="h-6 w-6 text-[#00CFFF]" />
                <span className="text-xl font-bold bg-gradient-to-r from-[#00CFFF] to-[#7B61FF] bg-clip-text text-transparent">
                  QuickBoost
                </span>
              </div>
              <p className="text-[#A0A0A0] text-sm">
                Building exceptional web experiences with modern technology and creative design.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-[#E0E0E0] mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <button onClick={() => scrollToSection('about')} className="text-[#A0A0A0] hover:text-[#00CFFF] transition-colors">
                    About
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('services')} className="text-[#A0A0A0] hover:text-[#00CFFF] transition-colors">
                    Services
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('contact')} className="text-[#A0A0A0] hover:text-[#00CFFF] transition-colors">
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-[#E0E0E0] mb-4">Contact Info</h4>
              <ul className="space-y-2 text-sm text-[#A0A0A0]">
                <li className="flex items-center space-x-2">
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  <span>+62 6328 8522</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-[#EA4335]" />
                  <span className="break-all">aaryaveersharma16@gmail.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 text-center">
            <p className="text-[#A0A0A0] text-sm">
              &copy; {new Date().getFullYear()} QuickBoost. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
