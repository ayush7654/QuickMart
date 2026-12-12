import React, { useEffect, useRef } from 'react'
import './AntiGravityFloat.css'
import { Check } from 'lucide-react'
import CurvingTextStrip from '../CurvingTextStrip/CurvingTextStrip'
import { motion } from 'framer-motion'

const START_THRESHOLD = 0.2

const petfoodData = [
  { title: 'Increased energy & vitality', para: 'The dog is more active and happier' },
  {
    title: 'Strengthening the immune system',
    para: 'Protection from skin conditions, allergies and diseases'
  },
  {
    title: 'Less & “cleaner” impurities',
    para: 'Indication of excellent food assimilation'
  },
  { title: 'Healthy & shiny coat', para: 'External sign of proper nutrition' }
]

const floatingImages = [
  {
    id: 1,
    src: 'petfood1.png',
    startY: '0%',
    endY: '-50%',
    startRotate: 0,
    endRotate: -100,
    smoothness: 1850,
    className: 'float-one'
  },
  {
    id: 2,
    src: 'petfood2.png',
    startY: '0%',
    endY: '-40%',
    startRotate: 0,
    endRotate: -80,
    smoothness: 2100,
    className: 'float-two'
  },
  {
    id: 3,
    src: 'petfood3.png',
    startY: '0%',
    endY: '-46%',
    startRotate: 0,
    endRotate: -75,
    smoothness: 1700,
    className: 'float-three'
  },
  {
    id: 4,
    src: 'petfood4.png',
    startY: '0%',
    endY: '-34%',
    startRotate: 0,
    endRotate: 85,
    smoothness: 2300,
    className: 'float-four'
  },
  {
    id: 5,
    src: 'petfood5.png',
    startY: '0%',
    endY: '-23%',
    startRotate: 0,
    endRotate: -50,
    smoothness: 1950,
    className: 'float-five'
  },
  {
    id: 6,
    src: 'petfood6.png',
    startY: '0%',
    endY: '-15%',
    startRotate: 0,
    endRotate: 60,
    smoothness: 2200,
    className: 'float-six'
  },
  {
    id: 7,
    src: 'petfood7.png',
    startY: '0%',
    endY: '-10%',
    startRotate: 0,
    endRotate: -50,
    smoothness: 2200,
    className: 'float-seven'
  },
  {
    id: 8,
    src: 'petfood8.png',
    startY: '0%',
    endY: '-10%',
    startRotate: 0,
    endRotate: 2.5,
    smoothness: 2200,
    className: 'float-eight'
  }
]

// Convert percentage strings into pixels using wrapper height
const percentageToPixels = (value, wrapperHeight) => {
  return (parseFloat(value) / 100) * wrapperHeight
}

export default function AntiGravityFloat() {
  const containerRef = useRef(null)
  const imageRefs = useRef([])
  const transforms = useRef(
    floatingImages.map((image) => ({
      currentY: 0,
      targetY: 0,
      currentRotate: image.startRotate ?? 0,
      targetRotate: image.startRotate ?? 0
    }))
  )

  useEffect(() => {
    let lastTime = 0
    let animationFrame

    const handleScroll = () => {
      if (!containerRef.current) return

      const rect = containerRef.current.getBoundingClientRect()
      const wrapperHeight = rect.height
      const windowHeight = window.innerHeight

      const rawProgress = Math.max(
        0,
        Math.min(1, (windowHeight - rect.top) / (windowHeight + wrapperHeight))
      )

      const progress =
        rawProgress <= START_THRESHOLD
          ? 0
          : (rawProgress - START_THRESHOLD) / (1 - START_THRESHOLD)

      floatingImages.forEach((image, index) => {
        const startY = percentageToPixels(image.startY, wrapperHeight)
        const endY = percentageToPixels(image.endY, wrapperHeight)
        const startRotate = image.startRotate ?? 0
        const endRotate = image.endRotate ?? 0

        transforms.current[index].targetY =
          startY + (endY - startY) * progress
        transforms.current[index].targetRotate =
          startRotate + (endRotate - startRotate) * progress
      })
    }

    const animate = (time) => {
      if (!lastTime) lastTime = time

      const deltaTime = Math.min(time - lastTime, 64)
      lastTime = time

      floatingImages.forEach((image, index) => {
        const item = transforms.current[index]
        const ease = 1 - Math.exp(-deltaTime / image.smoothness)

        item.currentY += (item.targetY - item.currentY) * ease
        item.currentRotate += (item.targetRotate - item.currentRotate) * ease

        const element = imageRefs.current[index]
        if (element) {
          element.style.transform = `translate3d(0, ${item.currentY}px, 0) rotate(${item.currentRotate.toFixed(2)}deg)`
        }
      })

      animationFrame = requestAnimationFrame(animate)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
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
  clipPath: 'inset(0 50% 0 50%)'
}}
whileInView={{
  clipPath: 'inset(0 0% 0 0%)'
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
              delay: 0.15,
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
        <CurvingTextStrip />
      </div>

      <div className="floating-food-imgs">
        {floatingImages.map((image, index) => (
          <div
            key={image.id}
            ref={(element) => {
              imageRefs.current[index] = element
            }}
            className={`floating-img ${image.className}`}
          >
            <img src={`HomeCollections/PetCareImages/${image.src}`} alt="" />
          </div>
        ))}
      </div>

      <div className="petfood-bowl-image">
        <img src="HomeCollections/PetCareImages/petfood-bowl1.png" alt="" />
      </div>
    </div>
  )
}