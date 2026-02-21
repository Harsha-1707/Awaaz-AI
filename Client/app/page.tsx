"use client"

import Navbar from "../components/Navbar"
import LandingSection from "../components/LandingSection"
import AboutUs from "../components/AboutUs"
import Carousel from "../components/Carousel"
import UserFeedback from "../components/UserFeedback"
import Footer from "../components/Footer"
import { motion, useScroll, useSpring } from "framer-motion"

export default function Home() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-[100] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <LandingSection />
        
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent -z-10" />
          <Carousel />
        </div>

        <AboutUs />
        
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-indigo-600/5 to-transparent -z-10" />
          <UserFeedback />
        </div>
      </main>

      <Footer />
    </div>
  )
}
