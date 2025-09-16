import { useEffect, useRef, useState } from 'react';
import { FiTrendingUp, FiAward, FiHeart, FiUsers } from 'react-icons/fi';
import { motion } from 'framer-motion';

const ElegantCounter = () => {
  const [startCounters, setStartCounters] = useState(false);
  const counterRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStartCounters(true);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, []);

  const counterItems = [
    {
      icon: <FiTrendingUp className="text-[#A77F60]" size={24} />,
      endValue: 250,
      suffix: '+',
      label: 'Projects Completed'
    },
    {
      icon: <FiAward className="text-[#A77F60]" size={24} />,
      endValue: 15,
      suffix: '+',
      label: 'Design Awards'
    },
    {
      icon: <FiHeart className="text-[#A77F60]" size={24} />,
      endValue: 98,
      suffix: '%',
      label: 'Client Satisfaction'
    },
    {
      icon: <FiUsers className="text-[#A77F60]" size={24} />,
      endValue: 50,
      suffix: '+',
      label: 'Happy Clients'
    }
  ];

  return (
    <div 
      ref={counterRef}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F8F4F0]"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-cookie font-medium text-[#56131B] mb-4">
            Our Impact in Numbers
          </h1>
          <div className="w-24 h-1 bg-[#A77F60] mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {counterItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col items-center"
            >
              {/* Circular counter container */}
              <div className="relative w-40 h-40 mb-6 hover:shadow-xl hover:shadow-[#00000042] transition-shadow duration-300 rounded-full overflow-hidden shadow-sm">
                {/* Background circle */}
                <div className="absolute inset-0 rounded-full border-8 border-[#E3C8AE]"></div>
                
                {/* Animated progress circle */}
                <motion.div
                  className="absolute inset-0 rounded-full border-8 border-[#A77F60] border-t-[#E3C8AE] border-r-[#E3C8AE]"
                  initial={{ rotate: 45 }}
                  animate={{ rotate: startCounters ? 405 : 45 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
                
                {/* Counter content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-12 h-12 mb-2 rounded-full bg-[#F8F4F0] flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div className="text-3xl font-playfair font-medium text-[#56131B]">
                    {startCounters && (
                      <Counter
                        from={0}
                        to={item.endValue}
                        duration={2}
                        suffix={item.suffix}
                      />
                    )}
                  </div>
                </div>
              </div>
              
              <p className="text-md text-[#71142A] uppercase tracking-wider text-center">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Counter component remains the same
const Counter = ({ from, to, duration, suffix }) => {
  const [count, setCount] = useState(from);
  const frameRef = useRef();

  useEffect(() => {
    let start = null;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / (duration * 1000), 1);
      setCount(Math.floor(progress * (to - from) + from));
      
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step);
      }
    };
    
    frameRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameRef.current);
  }, [from, to, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

export default ElegantCounter;