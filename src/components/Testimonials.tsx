import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const reviews = [
  { name: 'N. Sowjanya Raj', role: 'Parent of Arjun', text: 'Tiny Toes has been a second home for Arjun. Exceptional care and a very safe environment. My child has blossomed here!', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sowjanya&backgroundColor=b6e3f4' },
  { name: 'Tejaswa', role: 'Parent of Myra', text: 'The curriculum is perfect for early development. Highly recommended for parents in MVP Colony seeking quality education.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tejaswa&backgroundColor=c0aede' },
  { name: 'Srilatha', role: 'Parent of Vivaan', text: 'Professional staff and wonderful activities. The best preschool experience in Vizag with a focus on holistic growth.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Srilatha&backgroundColor=ffdfbf' },
  { name: 'Naveen K.', role: 'Parent of Ananya', text: 'Caring teachers and a very clean campus. My daughter loves going to school every day! Truly a premium preschool.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Naveen&backgroundColor=d1d4f9' },
  { name: 'Sarah M.', role: 'Parent of Leo', text: 'Tiny Toes has been a second home for Leo. The caring staff and creative environment are unmatched!', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah&backgroundColor=b6e3f4' },
  { name: 'John D.', role: 'Parent of Emma', text: 'We noticed a huge improvement in Emma\'s social skills and confidence. Highly recommend this preschool.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John&backgroundColor=c0aede' },
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#FDF8F5] px-4 py-20 overflow-hidden">
      <div className="text-center mb-16 relative z-10">
        <h2 className="text-4xl md:text-6xl font-heading text-gray-800 mb-4">What Parents Say</h2>
        <div className="w-24 h-2 bg-secondary mx-auto rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 relative z-10 flex-1 flex items-center">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true, dynamicBullets: true }}
          className="pb-16"
        >
          {reviews.map((review, idx) => (
            <SwiperSlide key={idx} className="h-auto">
              <motion.div 
                whileHover={{ y: -10 }}
                className="bg-white h-[400px] p-8 rounded-[3rem] shadow-xl border border-gray-100 flex flex-col items-center text-center relative mt-12 mb-8 group transition-all duration-500 hover:shadow-2xl hover:border-pink-200"
              >
                <div className="absolute -top-12 w-24 h-24 rounded-full border-[6px] border-white shadow-2xl overflow-hidden bg-gray-50 group-hover:scale-110 transition-transform duration-500">
                  <img src={review.avatar} alt={review.name} className="w-full h-full object-cover" />
                </div>
                <Quote size={40} className="text-pink-500/20 mb-6 mt-10 group-hover:text-pink-500 transition-colors" />
                <p className="text-lg text-gray-600 italic font-sans flex-1 mb-6 leading-relaxed">"{review.text}"</p>
                <div className="mt-auto">
                  <h4 className="font-heading text-2xl text-gray-900 group-hover:text-pink-600 transition-colors">{review.name}</h4>
                  <p className="text-sm font-bold text-pink-500/80 uppercase tracking-widest">{review.role}</p>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};
