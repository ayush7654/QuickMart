
import React, { useEffect, useRef } from 'react'
import './AntiGravityFloat.css'
import { Check, CheckCircle2 } from "lucide-react";
import CurvingTextStrip from '../CurvingTextStrip/CurvingTextStrip';
import { motion } from 'framer-motion'



const cardVariants = {
  hidden: {
    clipPath: 'inset(0 100% 0 0)'
  },
  visible: {
    clipPath: 'inset(0 0% 0 0)',
    transition: {
      duration: 0.9,
      ease: [0.65, 0, 0.35, 1],
      when: 'beforeChildren'
    }
  }
}

const contentVariants = {
  hidden: {
    opacity: 0,
    y: 15
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut'
    }
  }
}

const petfoodData = [
  {title:'Increased energy & vitality', para:'The dog is more active and happier'},
    {title:'Strengthening the immune system', para:'Protection from skin conditions, allergies and diseases'},
      {title:'Less & “cleaner” impurities', para:'Indication of excellent food assimilation'},
  {title:'Healthy & shiny coat', para:'External sign of proper nutrition'},


]

export default function AntiGravityFloat() {
  const containerRef = useRef(null)

  // All movement values are now percentages of wrapper height
  const floatingImages = [
    {
      id: 1,
      src: 'petfood1.png',
      startY: '0%',
      endY: '-50%',
      smoothness: 1850,
      className: 'float-one'
    },
    {
      id: 2,
      src: 'petfood2.png',
      startY: '0%',
      endY: '-40%',
      smoothness: 2100,
      className: 'float-two'
    },
    {
      id: 3,
      src: 'petfood3.png',
      startY: '0%',
      endY: '-46%',
      smoothness: 1700,
      className: 'float-three'
    },
    {
      id: 4,
      src: 'petfood4.png',
      startY: '0%',
      endY: '-34%',
      smoothness: 2300,
      className: 'float-four'
    },
    {
      id: 5,
      src: 'petfood5.png',
      startY: '0%',
      endY: '-23%',
      smoothness: 1950,
      className: 'float-five'
    },
    {
      id: 6,
      src: 'petfood6.png',
      startY: '0%',
      endY: '-15%',
      smoothness: 2200,
      className: 'float-six'
    },
    {
      id: 7,
      src: 'petfood7.png',
      startY: '0%',
      endY: '-10%',
      smoothness: 2200,
      className: 'float-seven'
    },
    {
      id: 8,
      src: 'petfood8.png',
      startY: '0%',
      endY: '-10%',
      smoothness: 2200,
      className: 'float-eight'
    }
  ]

  const imageRefs = useRef([])

  const positions = useRef(
    floatingImages.map(image => ({
      current: 0,
      target: 0
    }))
  )

  // Convert percentage strings into pixels using wrapper height
  const percentageToPixels = (value, wrapperHeight) => {
    return (parseFloat(value) / 100) * wrapperHeight
  }

  useEffect(() => {
    let lastTime = 0
    let animationFrame

    const handleScroll = () => {
      if (!containerRef.current) return

      const rect = containerRef.current.getBoundingClientRect()
      const wrapperHeight = rect.height
      const windowHeight = window.innerHeight

      const progress = Math.max(
        0,
        Math.min(
          1,
          (windowHeight - rect.top) /
          (windowHeight + wrapperHeight)
        )
      )

      floatingImages.forEach((image, index) => {
        const startY = percentageToPixels(
          image.startY,
          wrapperHeight
        )

        const endY = percentageToPixels(
          image.endY,
          wrapperHeight
        )

        positions.current[index].target =
          startY + (endY - startY) * progress
      })
    }

    const animate = (time) => {
      if (!lastTime) lastTime = time

      const deltaTime = Math.min(time - lastTime, 64)
      lastTime = time

      floatingImages.forEach((image, index) => {
        const position = positions.current[index]

        const ease =
          1 - Math.exp(-deltaTime / image.smoothness)

        position.current +=
          (position.target - position.current) * ease

        const element = imageRefs.current[index]

        if (element) {
          element.style.transform =
            `translate3d(0, ${position.current}px, 0)`
        }
      })

      animationFrame = requestAnimationFrame(animate)
    }

    window.addEventListener('scroll', handleScroll, {
      passive: true
    })

    window.addEventListener('resize', handleScroll)

    handleScroll()
    animationFrame = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <div className="floating-wrapper" ref={containerRef}>

   
{petfoodData.map((card, index) => (
  <motion.div
    key={index}
    className={`petfood-card petfoodCard${index + 1}`}
    initial={{
      clipPath: 'inset(0 100% 0 0)'
    }}
    whileInView={{
      clipPath: 'inset(0 0 0 0)'
    }}
    viewport={{
      once: true,
      amount: 0
    }}
    transition={{
      duration: 1,
      delay: index * 0.15,
      ease: 'easeInOut'
    }}
  >
    <motion.div
      className="petfood-card-content"
      initial={{
        opacity: 0,
        y: 20
      }}
      whileInView={{
        opacity: 1,
        y: 0
      }}
      viewport={{
        once: true,
        amount: 0
      }}
      transition={{
        duration: 0.5,
        delay:  0.15 ,
        ease: 'easeOut'
      }}
    >
      <div className="petfood-icon-wrapper">
        <div className="petfood-icon">
          <Check size={15} />
        </div>
      </div>

      <div className="petfood-card-info">
        <span className="petfood-title">{card.title}</span>
        <span className="petfood-para">{card.para}</span>
      </div>
    </motion.div>
  </motion.div>
))}
        <div className="curving-strip-wrapper">
        <CurvingTextStrip/>
    </div>
    


      <div className="floating-food-imgs">
        {floatingImages.map((image, index) => (
          <div
            key={image.id}
            ref={element => imageRefs.current[index] = element}
            className={`floating-img ${image.className}`}
          >
            <img src={image.src} alt="" />
          </div>
        ))}
      </div>

      <div className="petfood-bowl-image">
        <img src="petfood-bowl1.png" alt="" />
      </div>

    </div>
  )
}
