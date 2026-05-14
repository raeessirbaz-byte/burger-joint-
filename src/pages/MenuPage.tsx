import React from 'react';
import { motion } from 'motion/react';
import { Beer, Coffee, Utensils, Zap, Flame, Snowflake, IceCream } from 'lucide-react';

const MENU_ITEMS = {
  burgers: [
    { name: "Hamburger", price: "$16.00", calories: "Prime Angus" },
    { name: "Cheeseburger", price: "$17.50", calories: "Bestseller" },
    { name: "Double Hamburger", price: "$25.00", calories: "Double Meat" },
    { name: "Double Cheeseburger", price: "$27.00", calories: "Double Meat & Cheese" },
  ],
  alternative: [
    { name: "Beyond® Burger", price: "$19.50", isVeg: true },
    { name: "Beyond® Cheeseburger", price: "$22.00", isVeg: true },
    { name: "Chipotle Chicken Sandwich", price: "$17.75" },
    { name: "Grilled Cheese Sandwich", price: "$11.00" },
  ],
  fixins: [
    { name: "Mr. Bing Chili Crisp", price: "+$2.25" },
    { name: "Bacon", price: "+$2.25" },
    { name: "Sautéed Onion", price: "+$2.50" },
    { name: "Sautéed Mushrooms", price: "+$2.00" },
    { name: "Spicy Slaw", price: "+$2.50" },
    { name: "Jalapeño", price: "+$2.25" },
  ],
  sides: [
    { name: "French Fries", price: "$10.50" },
    { name: "Sweet Potato Fries", price: "$11.50" },
    { name: "Whole Pickle", price: "$5.00" },
    { name: "Spicy Slaw Side", price: "$5.50" },
  ],
  shakes: [
    { name: "Vanilla", price: "$13.00" },
    { name: "Chocolate", price: "$13.75" },
    { name: "Strawberry", price: "$13.75" },
    { name: "Oreo", price: "$15.00" },
    { name: "Special of the Month", price: "$15.00" },
  ],
  drinks: [
    { name: "Draft Beer", price: "$12.00" },
    { name: "House Wine", price: "$10.00" },
    { name: "Mionetto Prosecco", price: "$22.00" },
    { name: "Soda / Lemonade", price: "$6.50" },
  ]
};

export default function MenuPage() {
  return (
    <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 pt-28 pb-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <span className="text-brand-red font-bold uppercase tracking-[0.4em] text-[10px] md:text-xs mb-4 block">THOMPSON CENTRAL PARK</span>
        <h1 className="font-display text-7xl md:text-8xl lg:text-[150px] leading-none uppercase italic tracking-tighter">
          THE <br /><span className="text-outline-brand">WORKS.</span>
        </h1>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Main Burgers Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-8 bento-card bg-brand-zinc p-6 md:p-8 lg:p-12"
        >
          <div className="flex items-center gap-4 mb-10">
            <Flame className="text-brand-red w-6 h-6 md:w-8 md:h-8" />
            <h2 className="font-display text-4xl md:text-5xl uppercase italic tracking-tighter">PRIME BURGERS</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {MENU_ITEMS.burgers.map((item, idx) => (
              <motion.div 
                key={item.name} 
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="border-b border-white/10 pb-4 group cursor-default"
              >
                <div className="flex justify-between items-end mb-2">
                  <h3 className="font-display text-3xl group-hover:text-brand-red transition-colors">{item.name}</h3>
                  <span className="font-display text-xl">{item.price}</span>
                </div>
                <p className="text-[10px] uppercase font-bold tracking-widest text-white/40">{item.calories}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16">
            <div className="flex items-center gap-4 mb-10">
              <Utensils className="text-brand-red" size={32} />
              <h2 className="font-display text-5xl uppercase italic tracking-tighter">ALTERNATIVES</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {MENU_ITEMS.alternative.map((item, idx) => (
                <motion.div 
                  key={item.name} 
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="border-b border-white/10 pb-4 group"
                >
                  <div className="flex justify-between items-end mb-2">
                    <h3 className="font-display text-2xl group-hover:text-brand-red transition-colors">{item.name}</h3>
                    <span className="font-display text-lg">{item.price}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Fixins Card */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:col-span-4 bento-card bg-brand-red p-8 flex flex-col justify-between"
        >
          <div>
            <h2 className="font-display text-4xl uppercase tracking-tighter leading-none mb-8 italic">TOP IT OFF</h2>
            <div className="space-y-4">
              {MENU_ITEMS.fixins.map((item, idx) => (
                <motion.div 
                  key={item.name} 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex justify-between font-bold uppercase text-[10px] tracking-widest border-b border-white/20 pb-2"
                >
                  <span>{item.name}</span>
                  <span>{item.price}</span>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="mt-12 bg-white/10 p-4 rounded-xl">
             <p className="text-[10px] font-bold uppercase tracking-widest leading-relaxed">
               All Burgers come with "The Works" unless specified otherwise: Lettuce, Tomato, Onion, Pickles, Mayo, Mustard, Ketchup.
             </p>
          </div>
        </motion.div>

        {/* Sides Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-6 bento-card bg-brand-light text-brand-dark p-8"
        >
          <h2 className="font-display text-5xl uppercase tracking-tighter italic mb-8 text-brand-red">SIDES</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {MENU_ITEMS.sides.map((item, idx) => (
              <motion.div 
                key={item.name} 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="border-b border-brand-dark/10 pb-2"
              >
                <div className="flex justify-between font-display text-2xl">
                  <span>{item.name}</span>
                  <span>{item.price}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Shakes Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-6 bento-card bg-white text-brand-dark p-8 group overflow-hidden relative"
        >
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-8">
              <h2 className="font-display text-5xl uppercase tracking-tighter italic text-brand-red">SHAKES</h2>
              <IceCream className="text-brand-red group-hover:scale-125 transition-transform" size={40} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {MENU_ITEMS.shakes.map((item, idx) => (
                <motion.div 
                  key={item.name} 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="border-b border-brand-dark/10 pb-2"
                >
                  <div className="flex justify-between font-display text-2xl">
                    <span>{item.name}</span>
                    <span>{item.price}</span>
                  </div>
                </motion.div>
              ))}
            </div>
            <p className="mt-8 font-bold uppercase text-[10px] tracking-widest opacity-40">Make it boozy! +$16.00</p>
          </div>
          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 0.03 }}
            viewport={{ once: true }}
            className="absolute -bottom-10 -right-10 font-display text-[200px] leading-none rotate-12 pointer-events-none uppercase"
          >
            COLD
          </motion.div>
        </motion.div>

        {/* Drinks Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-12 bento-card bg-brand-zinc p-8 lg:p-12"
        >
          <div className="flex items-center gap-4 mb-10">
              <Beer className="text-brand-red" size={32} />
              <h2 className="font-display text-5xl uppercase italic tracking-tighter">ADULT BEVERAGES & MORE</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {MENU_ITEMS.drinks.map((item, idx) => (
              <motion.div 
                key={item.name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <h3 className="font-display text-2xl group-hover:text-brand-red transition-colors mb-2 uppercase italic">{item.name}</h3>
                <p className="font-display text-xl text-brand-red">{item.price}</p>
                <div className="h-0.5 w-12 bg-white/20 mt-4" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
