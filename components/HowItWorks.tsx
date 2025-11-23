import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MessageCircle, ClipboardList, FileCheck, CalendarClock } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: "تواصل مبدئي",
    desc: "اضغط على زر الواتساب للتحدث مباشرة مع خدمة العملاء وتحديد أهدافك.",
    icon: <MessageCircle size={28} />,
    color: "bg-sage text-forest"
  },
  {
    id: 2,
    title: "التقييم الطبي",
    desc: "يصلك نموذج طبي شامل لملء تاريخك الصحي، ليقوم الطبيب المختص بدراسته بدقة.",
    icon: <ClipboardList size={28} />,
    color: "bg-orange text-white"
  },
  {
    id: 3,
    title: "استلام الخطة",
    desc: "خلال ٢٤ ساعة، تستلم خطة علاجية وغذائية (PDF) مفصلة خصيصاً لجسمك.",
    icon: <FileCheck size={28} />,
    color: "bg-sage text-forest"
  },
  {
    id: 4,
    title: "المتابعة المستمرة",
    desc: "متابعة دورية مباشرة مع طبيبك عبر واتساب لضمان الالتزام وتعديل الخطة.",
    icon: <CalendarClock size={28} />,
    color: "bg-forest text-cream"
  }
];

const HowItWorks: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="how-it-works" className="py-24 px-6 md:px-12 bg-cream overflow-hidden">
      <div className="max-w-5xl mx-auto" ref={containerRef}>
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block bg-orange/10 text-orange px-4 py-1 rounded-full text-sm font-bold mb-4"
          >
            خطوات بسيطة
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-forest mb-6"
          >
            رحلة المشترك معنا
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-forest/70 max-w-xl mx-auto text-lg font-medium"
          >
            من لحظة التواصل وحتى الوصول لهدفك، نحن معك خطوة بخطوة بإشراف طبي كامل.
          </motion.p>
        </div>

        <div className="relative">
          {/* Central Vertical Line (Desktop) */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-sage/30 -translate-x-1/2 hidden md:block rounded-full">
            <motion.div 
              style={{ height: lineHeight }}
              className="w-full bg-orange origin-top rounded-full"
            />
          </div>

          {/* Left Line (Mobile) */}
          <div className="absolute right-8 top-0 bottom-0 w-1 bg-sage/30 md:hidden rounded-full">
             <motion.div 
              style={{ height: lineHeight }}
              className="w-full bg-orange origin-top rounded-full"
            />
          </div>

          <div className="space-y-16 md:space-y-24 relative z-10">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <StepCard key={step.id} step={step} index={index} isEven={isEven} />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

interface StepCardProps {
  step: { id: number; title: string; desc: string; icon: React.ReactNode; color: string };
  index: number;
  isEven: boolean;
}

const StepCard: React.FC<StepCardProps> = ({ step, index, isEven }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`flex flex-col md:flex-row items-center md:gap-16 gap-6 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
    >
      {/* Content Side */}
      <div className={`flex-1 ${isEven ? 'md:text-left pl-0 md:pl-10' : 'md:text-right pr-0 md:pr-10'} text-right w-full md:w-auto pr-24 md:pr-0`}>
        <h3 className="text-2xl font-bold text-forest mb-3 flex items-center gap-2 md:block">
          <span className="text-orange md:hidden">٠{step.id}</span>
          {step.title}
        </h3>
        <p className="text-forest/70 leading-relaxed font-medium text-lg">{step.desc}</p>
      </div>

      {/* Center Icon */}
      <div className="absolute right-0 md:relative md:right-auto flex-shrink-0">
        <div className="relative flex items-center justify-center">
           {/* Connecting pulse for current step */}
           <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1.5, opacity: 0.3 }}
            transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
            className={`absolute w-full h-full rounded-full ${index === 1 ? 'bg-orange' : 'bg-forest'}`}
           />
           
           <motion.div 
            whileHover={{ scale: 1.1 }}
            className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center shadow-xl border-4 border-white z-10 ${step.color}`}
          >
            {step.icon}
          </motion.div>

          {/* Number indicator for Desktop */}
          <div className={`hidden md:flex absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full items-center justify-center font-bold text-sm border border-sage shadow-sm text-forest`}>
            {step.id}
          </div>
        </div>
      </div>

      {/* Empty Side for alignment on desktop */}
      <div className="flex-1 hidden md:block" />
    </motion.div>
  );
};

export default HowItWorks;