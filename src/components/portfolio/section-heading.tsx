import { Link2 } from 'lucide-react'
import { motion } from 'motion/react'

import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  className?: string
  eyebrow?: string
  title: string
}

export function SectionHeading({
  className,
  eyebrow,
  title,
}: SectionHeadingProps) {
  return (
    <motion.div
      className={cn('mb-10 flex flex-col items-center gap-2', className)}
      initial={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.3 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {eyebrow ? (
        <span className="text-muted-foreground text-xs font-semibold uppercase">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-foreground flex items-center gap-2 text-center text-3xl font-black md:text-4xl">
        <Link2 className="text-foreground size-5" aria-hidden="true" />
        {title}
      </h2>
      <motion.span
        className="bg-foreground h-0.5 w-20 rounded-full"
        initial={{ scaleX: 0 }}
        style={{ transformOrigin: 'center' }}
        transition={{ duration: 0.45, ease: 'easeOut', delay: 0.1 }}
        viewport={{ once: true, amount: 0.3 }}
        whileInView={{ scaleX: 1 }}
      />
    </motion.div>
  )
}
