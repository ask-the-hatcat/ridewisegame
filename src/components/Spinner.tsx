import { motion } from 'motion/react'
import spinner18 from '../assets/icons/spinner-18.svg'
import spinner36 from '../assets/icons/spinner-36.svg'

/** Rotating arc: 18 px black (inside the primary button), 36 px lime (photo slot). */
export function Spinner({ size }: { size: 18 | 36 }) {
  return (
    <motion.img
      src={size === 18 ? spinner18 : spinner36}
      alt=""
      aria-hidden
      width={size}
      height={size}
      className="block shrink-0"
      style={{ width: size, height: size }}
      animate={{ rotate: 360 }}
      transition={{ duration: 0.9, ease: 'linear', repeat: Infinity }}
    />
  )
}
