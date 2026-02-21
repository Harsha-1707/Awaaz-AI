"use client"

import type React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Paperclip, Send, CheckCircle, ArrowRight, ArrowLeft, Sparkles, User, Mail, Phone, MapPin, Calendar, FileText, AlertCircle } from "lucide-react"
import axios from "axios"
import Navbar from "../../components/Navbar"
import { API_BASE_URL } from "@/lib/api"

const FileComplaint: React.FC = () => {
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNo: "",
    aadharNumber: "",
    city: "",
    date: "",
    description: "",
    file: null as File | null,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const nextStep = () => setStep(s => s + 1)
  const prevStep = () => setStep(s => s - 1)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    try {
      const data = {
        name: formData.name,
        email: formData.email,
        phoneNo: formData.phoneNo,
        aadharNumber: formData.aadharNumber,
        city: formData.city,
        date: formData.date,
        description: formData.description,
      }
      
      const response = await axios.post(`${API_BASE_URL}/complaints/create`, data)

      if (response.status === 201) {
        // Automatically try to generate an AI resolution for this new complaint
        try {
          const aiResponse = await axios.post(`${API_BASE_URL}/ai/resolve`, { description: formData.description });
          setAiResolution(aiResponse.data.resolution);
        } catch (aiErr) {
          console.error("AI Resolution skip:", aiErr);
        }
        
        setShowSuccess(true)
      }
    } catch (error: any) {
      console.error("Error submitting complaint:", error)
      setError(error.response?.data?.message || error.response?.data?.error || "Submission failed. Please check your network & MongoDB.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const [error, setError] = useState("")
  const [aiResolution, setAiResolution] = useState("")

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="pt-32 pb-20 px-4 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-black mb-4 tracking-tighter"
          >
            Resolution <span className="text-primary italic">Starts Here</span>
          </motion.h1>
          <p className="text-gray-500 font-medium">Step {step} of 3: {step === 1 ? "Personal Details" : step === 2 ? "Grievance Details" : "Review & Submit"}</p>
          
          {/* Progress Bar */}
          <div className="w-full h-2 bg-white/5 rounded-full mt-8 overflow-hidden">
            <motion.div 
              className="h-full bg-primary"
              initial={{ width: "33%" }}
              animate={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        <div className="glass p-8 md:p-12 rounded-[2.5rem] border border-white/5 shadow-2xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            {isSubmitting ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-20 flex flex-col items-center justify-center text-center"
              >
                <div className="relative w-20 h-20 mb-8">
                  <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
                  <motion.div 
                    className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-primary animate-pulse" />
                </div>
                <h3 className="text-2xl font-black mb-2">Analyzing Grievance...</h3>
                <p className="text-gray-500 font-medium tracking-tight">AI is categorizing your case for the right authorities</p>
              </motion.div>
            ) : showSuccess ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-20 flex flex-col items-center justify-center text-center"
              >
                <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center mb-8">
                  <CheckCircle className="w-12 h-12 text-emerald-400" />
                </div>
                <h3 className="text-3xl font-black mb-4">Submission Successful!</h3>
                <p className="text-gray-400 font-medium mb-6 max-w-sm mx-auto tracking-tight leading-relaxed">
                  Your voice has been recorded. Authorities have been alerted and AwaazAI is processing your resolution.
                </p>

                {aiResolution && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-10 p-6 rounded-3xl bg-primary/5 border border-primary/10 max-w-lg mx-auto"
                  >
                    <p className="text-xs font-black text-primary uppercase tracking-widest mb-3 flex items-center justify-center gap-2">
                       <Sparkles className="w-3 h-3" />
                       AwaazAI Instant Recommendation
                    </p>
                    <p className="text-gray-200 font-medium italic">"{aiResolution}"</p>
                  </motion.div>
                )}

                <button 
                  onClick={() => window.location.href = "/dashboard"}
                  className="bg-primary text-white px-8 py-4 rounded-2xl font-black flex items-center gap-2 hover:scale-105 transition-all"
                >
                  View in Dashboard
                  <ArrowRight className="w-5 h-5" />
                </button>
              </motion.div>
            ) : (
              <motion.form 
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={(e) => { e.preventDefault(); if(step < 3) nextStep(); else handleSubmit(e); }}
                className="space-y-6"
              >
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-500 text-sm font-bold flex gap-3 items-center mb-6"
                  >
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    {error}
                  </motion.div>
                )}

                {step === 1 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { name: "name", label: "Full Name", icon: User, type: "text" },
                      { name: "email", label: "Email Address", icon: Mail, type: "email" },
                      { name: "phoneNo", label: "Phone Number", icon: Phone, type: "tel" },
                      { name: "aadharNumber", label: "Aadhar ID", icon: ShieldCheck, type: "text" },
                    ].map((field) => (
                      <div key={field.name} className="space-y-2">
                        <label className="text-xs font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
                          {/* <field.icon className="w-3 h-3 text-primary" /> */}
                          {field.label}
                        </label>
                        <input
                          type={field.type}
                          name={field.name}
                          required
                          value={(formData as any)[field.name]}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                          placeholder={`Enter your ${field.label.toLowerCase()}`}
                        />
                      </div>
                    ))}
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-black text-gray-500 uppercase tracking-widest">City</label>
                        <input
                          type="text"
                          name="city"
                          required
                          value={formData.city}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Incident Date</label>
                        <input
                          type="date"
                          name="date"
                          required
                          value={formData.date}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Grievance Description</label>
                      <textarea
                        name="description"
                        rows={5}
                        required
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-3xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium resize-none"
                        placeholder="Describe the issue in detail..."
                      />
                    </div>
                    <div className="p-6 border-2 border-dashed border-white/10 rounded-[2rem] flex flex-col items-center justify-center gap-4 bg-white/2 hover:bg-white/5 transition-colors cursor-pointer relative">
                      <div className="p-4 rounded-2xl bg-primary/10 text-primary">
                        <Paperclip className="w-6 h-6" />
                      </div>
                      <div className="text-center">
                        <p className="font-bold text-white">Attach Evidence</p>
                        <p className="text-xs text-gray-500 font-medium">Images, PDF or Video (Max 10MB)</p>
                      </div>
                      <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-8 py-4">
                    <div className="grid grid-cols-2 gap-8">
                      <div className="glass p-6 rounded-3xl border border-white/5">
                        <h4 className="text-xs font-black text-primary uppercase mb-4 tracking-widest">Requester Info</h4>
                        <p className="text-lg font-black">{formData.name}</p>
                        <p className="text-sm text-gray-500">{formData.phoneNo}</p>
                      </div>
                      <div className="glass p-6 rounded-3xl border border-white/5">
                        <h4 className="text-xs font-black text-primary uppercase mb-4 tracking-widest">Location & Date</h4>
                        <p className="text-lg font-black">{formData.city}</p>
                        <p className="text-sm text-gray-500">{formData.date}</p>
                      </div>
                    </div>
                    <div className="glass p-8 rounded-3xl border border-white/5">
                      <h4 className="text-xs font-black text-primary uppercase mb-4 tracking-widest">Statement</h4>
                      <p className="text-gray-300 font-medium leading-relaxed italic">
                        "{formData.description}"
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex justify-between items-center pt-8 border-t border-white/5">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="px-6 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-white/5 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </button>
                  ) : <div />}
                  
                  <button
                    type="submit"
                    className={`px-10 py-4 rounded-2xl font-black flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-xl ${
                      step === 3 ? "bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20" : "bg-primary hover:bg-primary/90 shadow-primary/20"
                    }`}
                  >
                    {step === 3 ? "Confirm & Record" : "Next Step"}
                    {step === 3 ? <CheckCircle className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

// Simple Icon component to fix the naming issue
const ShieldCheck = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
    <path d="m9 12 2 2 4-4"/>
  </svg>
)

export default FileComplaint
