"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Send, CheckCircle2, Circle, Clock, ArrowRight, ShieldCheck, Mail, Hash } from "lucide-react"
import Navbar from "../../components/Navbar"

const TrackComplaint: React.FC = () => {
  const [showOtpInput, setShowOtpInput] = useState(false)
  const [otpSent, setOtpSent] = useState(false)
  const [timer, setTimer] = useState(300)
  const [showStatus, setShowStatus] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (otpSent && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000)
    }
    return () => clearInterval(interval)
  }, [otpSent, timer])

  const handleSendOtp = () => {
    setOtpSent(true)
    setShowOtpInput(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setShowStatus(true)
    }, 1500)
  }

  const timelineSteps = [
    { label: "Verification", status: "completed", date: "Oct 12, 10:30 AM" },
    { label: "AI Classification", status: "completed", date: "Oct 12, 10:31 AM" },
    { label: "Department Assigned", status: "completed", date: "Oct 12, 11:45 AM" },
    { label: "Action in Progress", status: "current", date: "Estimated Oct 15" },
    { label: "Final Resolution", status: "pending", date: "TBD" },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="pt-32 pb-20 px-4 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter">
            Track <span className="text-gradient">Progress</span>
          </h1>
          <p className="text-gray-500 font-medium">Get real-time updates on your submitted cases.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Tracking Form */}
          <div className="lg:col-span-2">
            <div className="glass p-8 rounded-[2.5rem] border border-white/5 shadow-2xl sticky top-32">
              <h3 className="text-xl font-black mb-8">Access Portal</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
                    <Hash className="w-3 h-3 text-primary" />
                    Complaint ID
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="AW-98234-X"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
                    <Mail className="w-3 h-3 text-primary" />
                    Verified Email
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      placeholder="citizen@domain.com"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium pr-28"
                    />
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      className="absolute right-2 top-2 bottom-2 bg-primary text-white text-[10px] font-black px-4 rounded-xl hover:bg-primary/90 transition-colors"
                    >
                      {otpSent ? "RESEND" : "SEND OTP"}
                    </button>
                  </div>
                </div>

                <AnimatePresence>
                  {showOtpInput && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-2"
                    >
                      <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Verification Key</label>
                      <input
                        type="text"
                        placeholder="••••••"
                        className="w-full bg-white/5 border border-primary/30 rounded-2xl py-4 px-6 text-center tracking-[0.5em] focus:outline-none font-black text-xl"
                      />
                      <p className="text-[10px] text-gray-500 text-center font-bold tracking-widest">
                        EXPIRES IN {Math.floor(timer / 60)}:{timer % 60 < 10 ? "0" : ""}{timer % 60}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-2 shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all mt-4 disabled:opacity-50"
                >
                  {loading ? "Authenticating..." : "Pull Records"}
                  {!loading && <Search className="w-5 h-5" />}
                </button>
              </form>
            </div>
          </div>

          {/* Status Display */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {!showStatus ? (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-full flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-[2.5rem] p-12 text-center"
                >
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6">
                    <ShieldCheck className="w-8 h-8 text-gray-700" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-600 mb-2">Secure Record Access</h4>
                  <p className="text-gray-500 text-sm max-w-xs mx-auto">Enter your credentials on the left to pull live status from AwaazAI nodes.</p>
                </motion.div>
              ) : (
                <motion.div 
                  key="status"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-8"
                >
                  <div className="glass p-8 rounded-[2.5rem] border border-white/5">
                    <div className="flex justify-between items-start mb-10">
                      <div>
                        <span className="text-[10px] font-black bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full uppercase tracking-widest">Active</span>
                        <h4 className="text-2xl font-black mt-4">Electrial Hazard <br/><span className="text-gray-500 font-medium text-lg">Indira Nagar, Sector B</span></h4>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold text-gray-500 uppercase">Risk Level</p>
                        <p className="text-lg font-black text-rose-500">CRITICAL</p>
                      </div>
                    </div>

                    {/* Timeline */}
                    <div className="space-y-8 relative">
                      <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-white/5" />
                      {timelineSteps.map((step, i) => (
                        <div key={i} className="flex gap-6 relative">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center z-10 ${
                            step.status === 'completed' ? 'bg-primary text-white' : 
                            step.status === 'current' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-400' : 
                            'bg-white/5 text-gray-700'
                          }`}>
                            {step.status === 'completed' ? <CheckCircle2 className="w-4 h-4" /> : 
                             step.status === 'current' ? <div className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" /> : 
                             <Circle className="w-4 h-4" />}
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-center mb-1">
                              <h5 className={`font-bold tracking-tight ${step.status === 'pending' ? 'text-gray-600' : 'text-white'}`}>{step.label}</h5>
                              <span className="text-[10px] font-black text-gray-500 uppercase">{step.date}</span>
                            </div>
                            {step.status === 'current' && (
                              <p className="text-xs text-primary font-bold">Officer 'S. Dixit' has been dispatched to location.</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gradient-to-tr from-emerald-500 to-teal-600 p-8 rounded-[2rem] flex items-center justify-between shadow-2xl shadow-emerald-500/20">
                    <div>
                      <h4 className="text-white font-black text-xl mb-1">Resolution ETA</h4>
                      <p className="text-white/80 font-bold">Within 48 Hours</p>
                    </div>
                    <button className="bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-xl font-bold hover:bg-white/30 transition-all">
                      Expedite?
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrackComplaint
