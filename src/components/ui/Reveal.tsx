import { motion, type HTMLMotionProps } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts content into view once, when it enters the viewport. */
export function Reveal({
  delay = 0,
  y = 22,
  children,
  ...rest
}: HTMLMotionProps<'div'> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, ease, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export const motionEase = ease;
