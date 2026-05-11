/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Instagram, Link as LinkIcon, Zap, Droplets, PenTool as Tool, ChevronLeft, ChevronRight, Phone } from 'lucide-react';

const services = [
  {
    title: "Elétrica Residencial",
    description: "Instalações, reparos, manutenção, quadros de energia, tomadas e iluminação.",
    icon: <Zap className="text-cyan-primary w-6 h-6" />,
    images: [
      "https://i.pinimg.com/1200x/d6/9f/e2/d69fe2dd2c4b5db8135967d2cb90e1e7.jpg",
      "https://i.pinimg.com/1200x/ba/c2/65/bac265b2c825ae1910982b39d3a7c114.jpg"
    ]
  },
  {
    title: "Hidráulica Residencial",
    description: "Vazamentos, instalações de torneiras e chuveiros, reparos em tubulações.",
    icon: <Droplets className="text-cyan-primary w-6 h-6" />,
    images: [
      "https://i.pinimg.com/1200x/38/f3/51/38f35189c6bf76f7c92e61b9bdd7e4a1.jpg",
      "https://i.pinimg.com/1200x/da/4a/6b/da4a6bb18170455d22b9bd62ff7177e0.jpg"
    ]
  },
  {
    title: "Montagem de Móveis",
    description: "Montagem de móveis novos e usados.",
    icon: <Tool className="text-cyan-primary w-6 h-6" />,
    images: [
      "https://i.pinimg.com/1200x/ed/ab/79/edab79471ab57fcdecdb2b1172491b4d.jpg",
      "https://i.pinimg.com/736x/b1/7c/b0/b17cb0e07c61c917362708643229ce2a.jpg"
    ]
  }
];

function ImageCarousel({ images }: { images: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative w-full aspect-square rounded-xl overflow-hidden mt-4 group/carousel shadow-inner bg-slate-100">
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="w-full h-full object-cover"
          alt={`Exemplo de serviço ${currentIndex + 1}`}
        />
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button 
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 text-dark opacity-0 group-hover/carousel:opacity-100 transition-opacity shadow-sm hover:bg-white z-20"
        aria-label="Imagem anterior"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button 
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 text-dark opacity-0 group-hover/carousel:opacity-100 transition-opacity shadow-sm hover:bg-white z-20"
        aria-label="Próxima imagem"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-1.5 z-20">
        {images.map((_, idx) => (
          <div 
            key={idx}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
              idx === currentIndex ? 'bg-cyan-primary w-3' : 'bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

const contactLinks = [
  {
    label: "WhatsApp",
    subtitle: "(11) 99999-9999",
    href: "https://wa.me/5511999999999",
    icon: <MessageCircle className="w-5 h-5 font-bold" />,
    color: "bg-[#25D366]/10 text-[#25D366] border-[#25D366]/20"
  },
  {
    label: "Telefone",
    subtitle: "(11) 99999-9999",
    href: "tel:5511999999999",
    icon: <Phone className="w-5 h-5" />,
    color: "bg-cyan-primary/10 text-cyan-primary border-cyan-primary/20"
  },
  {
    label: "Instagram",
    href: "https://instagram.com/rafael_servicos",
    icon: <Instagram className="w-5 h-5" />,
    color: "bg-[#E4405F]/10 text-[#E4405F] border-[#E4405F]/20"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

function RafaelLogo() {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl bg-gradient-to-br from-blue-700 to-blue-900 flex flex-col items-center justify-center text-white relative z-10 overflow-hidden">
        <div className="text-3xl font-display font-bold tracking-tighter mb-1">Rafael</div>
        <div className="flex space-x-2 mb-2">
          <Zap size={14} className="text-yellow-400" />
          <Droplets size={14} className="text-cyan-400" />
          <Tool size={14} className="text-orange-400" />
        </div>
        <div className="bg-black/80 w-full py-1 text-[8px] font-bold uppercase tracking-widest px-1">
          Serviços Residenciais
        </div>
      </div>
    );
  }

  return (
    <img 
      src="/input_file_0.png" 
      alt="Logo de Rafael - Serviços Residenciais" 
      className="w-32 h-32 rounded-full border-4 border-white shadow-xl object-cover relative z-10"
      onError={() => setError(true)}
      loading="eager"
    />
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-6 max-w-md mx-auto bg-slate-50/50">
      {/* Header */}
      <header className="flex flex-col items-center text-center space-y-4 mb-12">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="relative"
        >
          <div className="absolute inset-0 bg-cyan-primary blur-2xl opacity-10 rounded-full"></div>
          <RafaelLogo />
        </motion.div>
        
        <div className="space-y-1">
          <motion.h1 
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-3xl font-display font-bold text-dark tracking-tight"
          >
            Rafael
          </motion.h1>
          <motion.p 
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-sm font-medium text-cyan-primary uppercase tracking-widest"
          >
            Especialista em Serviços Residenciais
          </motion.p>
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 text-sm leading-relaxed max-w-[280px]"
        >
          Seu parceiro confiável para soluções completas no lar. Qualidade, eficiência e segurança em cada serviço.
        </motion.p>
      </header>

      <main className="w-full space-y-10">
        {/* Services Section */}
        <section className="space-y-4">
          <h2 className="text-lg font-display font-semibold text-center text-dark/80">Meus Serviços</h2>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid gap-4"
          >
            {services.map((service, index) => (
              <motion.article 
                key={index}
                variants={itemVariants}
                className="glass p-5 rounded-2xl flex flex-col space-y-4 group bg-white border border-slate-200"
              >
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-cyan-light rounded-xl group-hover:bg-cyan-primary/20 transition-colors shrink-0">
                    {service.icon}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-semibold text-dark">{service.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
                
                {/* Image Carousel */}
                {service.images && <ImageCarousel images={service.images} />}
              </motion.article>
            ))}
          </motion.div>
        </section>

        {/* Contact Links Section */}
        <section className="space-y-4">
          <h2 className="text-lg font-display font-semibold text-center text-dark/80">Entre em Contato</h2>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col space-y-3"
          >
            {contactLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                aria-label={`Entrar em contato via ${link.label}`}
                className={`flex items-center justify-between p-4 rounded-xl border-2 shadow-sm transition-all duration-300 ${link.color} group bg-white/80`}
              >
                <span className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-current/5">
                    {link.icon}
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="font-bold leading-tight">{link.label}</span>
                    {link.subtitle && <span className="text-[10px] opacity-70 font-medium tracking-wide">{link.subtitle}</span>}
                  </div>
                </span>
                <span className="opacity-40 group-hover:opacity-100 transition-opacity">
                  <LinkIcon className="w-4 h-4 translate-x-[-10px] group-hover:translate-x-0 transition-transform" />
                </span>
              </motion.a>
            ))}
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-20 text-center space-y-4 w-full">
        <p className="text-xs text-gray-400">
          &copy; 2026 Rafael. Todos os direitos reservados.
        </p>
        <div className="flex justify-center space-x-4 text-[10px] text-gray-500 uppercase tracking-widest">
          <a href="#" className="hover:text-cyan-primary transition-colors">Política de Privacidade</a>
          <span>&bull;</span>
          <a href="#" className="hover:text-cyan-primary transition-colors">Termos de Uso</a>
        </div>
      </footer>
    </div>
  );
}
