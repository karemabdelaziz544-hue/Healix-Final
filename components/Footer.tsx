import React from 'react';
import { Dna, Instagram, Twitter, Linkedin, MessageCircle } from 'lucide-react';
import Button from './Button';

const Footer: React.FC = () => {
  return (
    <footer className="bg-forest text-cream py-16 px-6 md:px-12 border-t border-white/10 text-right">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-cream text-forest p-2 rounded-xl">
              <Dna size={24} />
            </div>
            <span className="text-2xl font-bold">هيليكس</span>
          </div>
          <p className="text-sage/60 text-sm leading-relaxed font-medium">
            منصة طبية متكاملة تهدف لتحسين صحة المجتمع من خلال أنظمة غذائية وعلاجية يشرف عليها نخبة من الأطباء المتخصصين.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-bold mb-4 text-white text-lg">المنصة</h4>
          <ul className="space-y-2 text-sage/60 text-sm font-medium">
            <li><a href="#medical-team" className="hover:text-orange transition-colors">الفريق الطبي</a></li>
            <li><a href="#how-it-works" className="hover:text-orange transition-colors">كيف نعمل</a></li>
            <li><a href="#pricing" className="hover:text-orange transition-colors">الباقات</a></li>
            <li><a href="#" className="hover:text-orange transition-colors">قصص نجاح</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-white text-lg">الشركة</h4>
          <ul className="space-y-2 text-sage/60 text-sm font-medium">
            <li><a href="#" className="hover:text-orange transition-colors">من نحن</a></li>
            <li><a href="#" className="hover:text-orange transition-colors">انضم للفريق الطبي</a></li>
            <li><a href="#" className="hover:text-orange transition-colors">سياسة الخصوصية</a></li>
            <li><a href="#" className="hover:text-orange transition-colors">الشروط والأحكام</a></li>
          </ul>
        </div>

        {/* Contact/Newsletter */}
        <div>
          <h4 className="font-bold mb-4 text-white text-lg">تواصل معنا</h4>
          <p className="text-sage/60 text-sm mb-4 font-medium">هل لديك استفسار؟ نحن هنا للمساعدة.</p>
          <div className="flex flex-col gap-3">
             <Button variant="primary" className="py-2 text-sm justify-center" onClick={() => window.open('https://wa.me/123456789', '_blank')}>
                <MessageCircle size={18} />
                محادثة واتساب
             </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-white/20 text-xs font-medium">© ٢٠٢٤ هيليكس للصحة. جميع الحقوق محفوظة.</p>
        <div className="flex gap-4 text-white/40">
            <Instagram size={20} className="hover:text-white cursor-pointer transition-colors" />
            <Twitter size={20} className="hover:text-white cursor-pointer transition-colors" />
            <Linkedin size={20} className="hover:text-white cursor-pointer transition-colors" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;