import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

export const AnimatedCounter = ({ value = 0, duration = 1.8, prefix = '', suffix = '' }) => {
  const numericValue = typeof value === 'number' ? value : parseFloat(value) || 0;
  
  const spring = useSpring(0, {
    duration: duration * 1000,
    bounce: 0,
  });

  const displayValue = useTransform(spring, (latest) => Math.round(latest));

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    spring.set(numericValue);
    const unsubscribe = displayValue.on('change', (val) => {
      setCurrent(val);
    });
    return () => unsubscribe();
  }, [numericValue, spring, displayValue]);

  return (
    <span className="font-display font-bold tabular-nums">
      {prefix}
      {current.toLocaleString()}
      {suffix}
    </span>
  );
};
