import React from 'react';
import { motion } from 'motion/react';
import { Phone } from 'lucide-react';

const BURGER_IMAGES = [
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=2000&auto=format&fit=crop"
];

const VIBE_IMAGES = [
  "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1555396273-367ea474fb73?q=80&w=2000&auto=format&fit=crop"
];

export default function HomePage() {
  return (
    <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 pt-28">
      {/* The Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6 auto-rows-auto">
        
        {/* Main Hero Card (8x4) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="md:col-span-8 md:row-span-4 min-h-[400px] md:min-h-[500px] relative bento-card bg-brand-zinc group"
        >
          <img 
            src={BURGER_IMAGES[0]} 
            alt="Legendary Burger" 
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent" />
          <div className="absolute inset-0 p-6 md:p-8 lg:p-12 flex flex-col justify-end">
            <span className="text-brand-red font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs mb-4">ESTABLISHED 2002</span>
            <h1 className="font-display text-[14vw] md:text-8xl lg:text-9xl leading-none italic uppercase tracking-tighter mb-6 break-words">
              NO FRILLS.<br className="hidden md:block" /> JUST BURGERS.
            </h1>
            <p className="max-w-md text-white/70 text-base md:text-lg lg:text-xl font-medium mb-8">
              NYC&apos;s legendary secret venue. Flame-broiled prime angus, hand-pressed and cooked exactly how you like it.
            </p>
            <div className="flex gap-4">
              <button className="w-full md:w-auto px-8 py-3 bg-brand-red text-white text-sm font-bold uppercase tracking-widest rounded-full hover:bg-white hover:text-black transition-all">
                EAT NOW
              </button>
            </div>
          </div>
        </motion.div>

        {/* About/Secret Card (4x3) */}
        <motion.div 
          id="about" 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:col-span-4 md:row-span-3 bento-card bg-brand-light text-brand-dark p-8 flex flex-col justify-between"
        >
          <div>
            <h2 className="font-display text-4xl uppercase tracking-tighter mb-4 leading-none text-brand-red">The Hidden<br />Gem</h2>
            <p className="text-base font-medium leading-relaxed opacity-80 mb-6">
              Hidden behind a red velvet curtain in a luxury hotel lobby, a neon burger sign is all that denotes what lies beyond.
            </p>
            <ul className="space-y-4">
              <li className="border-b border-brand-dark/10 pb-2">
                <p className="font-bold uppercase text-xs tracking-widest opacity-40">The Vibe</p>
                <p className="text-sm font-bold text-brand-red">Wizard of Oz Secret</p>
              </li>
              <li>
                <p className="font-bold uppercase text-xs tracking-widest opacity-40">The History</p>
                <p className="text-sm font-bold">Started the craze in 2002.</p>
              </li>
            </ul>
          </div>
          <div className="text-xs uppercase font-bold tracking-[0.2em] opacity-40">
            New York&apos;s #1 BURGER JOINT
          </div>
        </motion.div>

        {/* Menu Card (4x3) */}
        <motion.div 
          id="menu" 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="md:col-span-4 md:row-span-3 bento-card bg-brand-red p-8 flex flex-col justify-between group cursor-pointer"
          onClick={() => window.location.href = '/menu'}
        >
          <div className="flex justify-between items-start">
            <h2 className="font-display text-4xl uppercase tracking-tighter leading-none italic">SIMPLE<br />MENU</h2>
            <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center font-display text-2xl group-hover:translate-y-2 transition-transform">↓</div>
          </div>
          <div className="space-y-3 pt-8 border-t border-white/20">
            {[
              { n: "Hamburger", p: "$12.50" },
              { n: "Cheeseburger", p: "$13.50" },
              { n: "Crispy Fries", p: "$4.50" },
              { n: "Milkshakes", p: "$7.50" },
            ].map(item => (
              <div key={item.n} className="flex justify-between font-bold uppercase text-xs tracking-tight">
                <span>{item.n}</span>
                <span>{item.p}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Review Card (5x2) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="md:col-span-5 md:row-span-2 bento-card bg-brand-zinc p-8 border border-white/5 flex flex-col justify-center"
        >
          <p className="text-xl lg:text-2xl italic font-medium leading-tight text-white/80">
            &quot;The best kept secret in New York... if you can find the neon burger sign behind the curtain.&quot;
          </p>
          <p className="mt-4 font-bold uppercase text-[10px] tracking-[0.2em] text-brand-red">— THE NEW YORK TIMES</p>
        </motion.div>

        {/* Social/Image Card (3x2) */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:col-span-3 md:row-span-2 bento-card bg-brand-zinc relative group overflow-hidden"
        >
          <img 
            src={VIBE_IMAGES[0]} 
            className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
            alt="Insta Vibe" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4 bg-brand-dark/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
            @burgerjointny
          </div>
        </motion.div>

        {/* Statement Row (Full Width) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-12 py-16 md:py-24 bento-card bg-white text-black flex items-center justify-center shadow-xl overflow-hidden"
        >
          <h2 className="font-display text-[9vw] md:text-8xl lg:text-[10rem] uppercase tracking-tighter italic leading-none text-center px-4">
            freshly butchered daily
          </h2>
        </motion.div>

        {/* Detailed Locations */}
        <motion.div 
          id="locations" 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="md:col-span-12 pt-12 pb-6"
        >
          <h2 className="font-display text-6xl uppercase tracking-tighter mb-8 italic">OUR OUTPOSTS</h2>
        </motion.div>

        {[
          { 
            name: "Industry City", 
            addr: "220 36th Street, Suite B114S", 
            city: "Brooklyn, NY 11232",
            tel: "718.801.8393",
            img: "https://images.unsplash.com/photo-1555396273-367ea474fb73?auto=format&fit=crop&q=80&w=1200",
            span: "md:col-span-4"
          },
          { 
            name: "Thompson Central Park", 
            addr: "119 West 56th Street", 
            city: "New York, NY 10019",
            tel: "212.708.7414",
            img: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1200",
            span: "md:col-span-4"
          },
          { 
            name: "Moynihan Food Hall", 
            addr: "383 West 31st Street, Unit 31", 
            city: "New York, NY 10001",
            tel: "212.253.9395",
            img: "https://images.unsplash.com/photo-1514361892635-6b07e31e75f9?auto=format&fit=crop&q=80&w=1200",
            span: "md:col-span-4"
          }
        ].map((loc, idx) => (
          <motion.div 
            key={idx} 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className={`${loc.span} bento-card bg-brand-zinc border border-white/5 group`}
          >
            <div className="h-48 overflow-hidden">
              <img src={loc.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={loc.name} referrerPolicy="no-referrer" />
            </div>
            <div className="p-6">
              <h3 className="font-display text-2xl uppercase tracking-tighter mb-2 italic group-hover:text-brand-red transition-colors">{loc.name}</h3>
              <div className="text-sm font-bold uppercase tracking-widest text-white/50 space-y-1">
                <p>{loc.addr}</p>
                <p>{loc.city}</p>
                <p className="text-white/70 pt-2 flex items-center gap-1"> {loc.tel}</p>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Catering Section */}
        <div id="catering" className="md:col-span-12 mt-12 mb-6">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-display text-5xl md:text-6xl uppercase tracking-tighter mb-8 italic"
            >
              CATERING
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="bento-card bg-brand-red p-8 md:p-12 flex flex-col justify-center"
                >
                    <h3 className="font-display text-4xl md:text-5xl uppercase tracking-tighter mb-6">FEED THE CROWD</h3>
                    <p className="text-lg md:text-xl font-medium opacity-95 mb-8 leading-relaxed">
                        Bringing the legendary Burger Joint experience to your office, party, or event. USDA Prime Angus, flame-broiled on site or delivered fresh.
                    </p>
                    <button className="w-full md:w-auto px-8 py-4 bg-black text-white font-display text-xl uppercase tracking-widest rounded-full hover:bg-white hover:text-black transition-all self-start">
                        ENQUIRE NOW
                    </button>
                </motion.div>
                <motion.div 
                   initial={{ opacity: 0 }}
                   whileInView={{ opacity: 1 }}
                   viewport={{ once: true }}
                   className="bento-card overflow-hidden"
                >
                    <img 
                        src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2000" 
                        alt="Catering" 
                        className="w-full h-full object-cover"
                    />
                </motion.div>
            </div>
        </div>

      </div>
    </div>
  );
}
