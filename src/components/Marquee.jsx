import { motion } from 'framer-motion'
import React from 'react'

function Marquee() {
  return (
    <div data-scroll data-scroll-section data-scroll-speed=".001" className='w-full py-20 bg-[#004D43] rounded-t-3xl'>
        <div className='text border-t-2 border-b-2 border-zince-500 flex whitespace-nowrap overflow-hidden'>
        <motion.h1 initial={{x:'0'}} animate={{x:'-100%'}} transition={{repeat: Infinity, ease:'linear', duration:10}} className=' pr-10 text-[18.5vw] leading-none font-["Neue_Montreal"] font-semibold tracking-tight uppercase mb-2'>We are ochi</motion.h1>
        <motion.h1 initial={{x:'0'}} animate={{x:'-100%'}} transition={{repeat: Infinity, ease:'linear', duration:10}} className='text-[18.5vw] leading-none font-["Neue_Montreal"] font-semibold tracking-tight uppercase mb-2'>We are ochi</motion.h1>
        </div>
    </div>
  )
}

export default Marquee