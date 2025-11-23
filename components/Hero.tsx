import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ArrowLeft, Stethoscope } from 'lucide-react';
import Button from './Button';

const Hero: React.FC = () => {
  // Generate some random positions for background particles
  const particles = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    delay: i * 0.1,
    yOffset: Math.sin(i) * 50,
  }));

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/123456789?text=أرغب في بدء رحلتي الصحية مع هيليكس', '_blank');
  };

  return (
    <section className="relative pt-32 pb-20 px-6 md:px-12 min-h-screen flex items-center overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sage/30 rounded-full blur-[100px] -z-10 animate-float" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange/10 rounded-full blur-[80px] -z-10 animate-float" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Right: Content (RTL layout makes this appear first visually) */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-sage"
          >
            <span className="w-2 h-2 rounded-full bg-orange animate-pulse" />
            <span className="text-sm font-bold text-forest tracking-wide">رعاية طبية حقيقية ١٠٠٪</span>
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-forest leading-[1.2] tracking-tight">
            صحتك مسؤولية <br />
            <span className="text-orange relative inline-block">
               أطباء متخصصين
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-sage -z-10 opacity-60" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M0 15 Q 50 0 100 15" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span>
            <br />
            مش مجرد أنظمة جاهزة.
          </h1>

          <p className="text-lg md:text-xl text-forest/80 max-w-lg leading-relaxed font-medium">
            تواصل مباشر مع فريق طبي متكامل (باطنة، أطفال، نساء وتوليد) لتصميم نظام غذائي يناسب حالتك الصحية ويضمن لك نتائج حقيقية.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button variant="primary" onClick={handleWhatsAppClick}>
              <MessageCircle size={20} />
              ابدأ رحلتك عبر واتساب
            </Button>
            <Button variant="outline" onClick={() => document.getElementById('medical-team')?.scrollIntoView({ behavior: 'smooth' })}>
              تعرف على الفريق الطبي <ArrowLeft size={18} />
            </Button>
          </div>

          <div className="flex items-center gap-4 pt-8">
            <div className="flex -space-x-3 space-x-reverse">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://picsum.photos/100/100?random=${i + 20}`}
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-cream object-cover"
                />
              ))}
            </div>
            <div className="text-sm font-bold text-forest">
              أكثر من <span className="text-orange">٥,٠٠٠+</span> مشترك يثقون بنا.
            </div>
          </div>
        </motion.div>

        {/* Left: Visual (Abstract DNA/Medical Helix) */}
        <div className="relative h-[400px] md:h-[600px] flex items-center justify-center">
          <motion.div
            className="relative w-full h-full flex justify-center items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {/* Simple CSS/Motion DNA Representation */}
            <div className="relative w-40 h-[80%]">
              {particles.map((p) => (
                <React.Fragment key={p.id}>
                  {/* Strand 1 */}
                  <motion.div
                    className="absolute left-0 w-4 h-4 bg-forest rounded-full shadow-lg"
                    style={{ top: `${(p.id / 20) * 100}%` }}
                    animate={{
                      x: [0, 100, 0],
                      scale: [1, 1.2, 0.8, 1],
                      zIndex: [10, 0, 10]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: p.delay
                    }}
                  />
                  {/* Strand 2 */}
                  <motion.div
                    className="absolute right-0 w-4 h-4 bg-orange rounded-full shadow-lg"
                    style={{ top: `${(p.id / 20) * 100}%` }}
                    animate={{
                      x: [0, -100, 0],
                      scale: [0.8, 1, 1.2, 0.8],
                      zIndex: [0, 10, 0]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: p.delay
                    }}
                  />
                </React.Fragment>
              ))}
            </div>
            
            {/* Floating Card Element */}
            <motion.div
              className="absolute bottom-20 -right-4 bg-white p-4 rounded-2xl shadow-xl border border-sage z-20"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              <div className="flex items-center gap-3">
                <div className="bg-sage/50 p-2 rounded-lg text-forest">
                  <Stethoscope size={20} />
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500 font-semibold uppercase">الحالة الصحية</p>
                  <p className="text-sm font-bold text-forest">متابعة دقيقة</p>
                </div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;