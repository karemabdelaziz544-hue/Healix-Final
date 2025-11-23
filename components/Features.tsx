import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Baby, HeartPulse, Apple } from 'lucide-react';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  className?: string;
  delay?: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, icon, className, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ y: -5 }}
    className={`bg-white p-8 rounded-3xl shadow-lg border border-sage/50 flex flex-col justify-between group text-right ${className}`}
  >
    <div className="mb-6">
      <div className="w-14 h-14 bg-cream rounded-2xl flex items-center justify-center text-forest group-hover:bg-orange group-hover:text-white transition-colors duration-300">
        {icon}
      </div>
    </div>
    <div>
      <h3 className="text-2xl font-bold text-forest mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed font-medium">{description}</p>
    </div>
  </motion.div>
);

const Features: React.FC = () => {
  return (
    <section id="medical-team" className="py-24 px-6 md:px-12 bg-cream relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-forest mb-4"
          >
            فريقنا الطبي المتخصص
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-forest/70 max-w-2xl mx-auto font-medium"
          >
            في هيليكس، لا نعتمد على الخوارزميات. صحتك أمانة في أيدي استشاريين في مختلف التخصصات لضمان سلامتك ووصولك للوزن المثالي.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(250px,auto)]">
          {/* Internal Medicine - Main Card */}
          <FeatureCard
            title="باطنة عامة وأمراض مزمنة"
            description="متابعة دقيقة لمرضى الضغط، السكري، ومقاومة الإنسولين لضمان تحسن مؤشراتك الحيوية مع نزول الوزن."
            icon={<Stethoscope size={32} />}
            className="md:col-span-2 md:row-span-2 bg-gradient-to-br from-white to-sage/20"
            delay={0.1}
          />

          {/* Pediatrics */}
          <FeatureCard
            title="طب الأطفال"
            description="برامج تغذية متخصصة لنمو صحي للأطفال، وعلاج مشاكل السمنة والنحافة في سن مبكر."
            icon={<Baby size={32} />}
            delay={0.2}
          />

          {/* OB/GYN */}
          <FeatureCard
            title="نساء وتوليد"
            description="أنظمة غذائية آمنة للحوامل والمرضعات، ومتابعة تغذوية لحالات تكيس المبايض واضطراب الهرمونات."
            icon={<HeartPulse size={32} />}
            delay={0.3}
          />
          
          {/* Nutrition */}
          <FeatureCard
            title="تغذية علاجية"
            description="تصميم خطط غذائية مرنة تناسب أسلوب حياتك، بدون حرمان، وبمكونات متوفرة في منزلك."
            icon={<Apple size={32} />}
            className="md:col-span-3"
            delay={0.4}
          />
        </div>
      </div>
    </section>
  );
};

export default Features;