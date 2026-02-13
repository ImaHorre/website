"use client";

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Check, User, Briefcase, Settings, Calendar, FileCheck, Mail, Phone, Building, MapPin } from "lucide-react"
import { Container } from "@/components/layout/Container"
import { Button } from "@/components/ui/Button"
import { useToastActions } from "@/components/ui/Toast"

interface FormData {
  // Step 1: Contact Information
  firstName: string
  lastName: string
  email: string
  phone: string
  company: string
  title: string

  // Step 2: Company & Project Details
  industry: string
  companySize: string
  location: string
  projectType: string
  currentProcess: string

  // Step 3: Technical Requirements
  productType: string
  dropletSize: string
  throughputRequirement: string
  qualityStandards: string[]

  // Step 4: Timeline & Budget
  timeline: string
  budget: string
  priority: string

  // Step 5: Additional Information
  specificRequirements: string
  heardAboutUs: string
  preferredContact: string
}

interface StepData {
  id: number
  title: string
  icon: React.ReactNode
  description: string
}

const steps: StepData[] = [
  {
    id: 1,
    title: "Contact Info",
    icon: <User className="w-5 h-5" />,
    description: "Your basic contact information"
  },
  {
    id: 2,
    title: "Company Details",
    icon: <Building className="w-5 h-5" />,
    description: "About your company and project"
  },
  {
    id: 3,
    title: "Requirements",
    icon: <Settings className="w-5 h-5" />,
    description: "Technical specifications needed"
  },
  {
    id: 4,
    title: "Timeline & Budget",
    icon: <Calendar className="w-5 h-5" />,
    description: "Project timeline and investment"
  },
  {
    id: 5,
    title: "Review",
    icon: <FileCheck className="w-5 h-5" />,
    description: "Review and submit your request"
  }
]

const initialFormData: FormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  company: "",
  title: "",
  industry: "",
  companySize: "",
  location: "",
  projectType: "",
  currentProcess: "",
  productType: "",
  dropletSize: "",
  throughputRequirement: "",
  qualityStandards: [],
  timeline: "",
  budget: "",
  priority: "",
  specificRequirements: "",
  heardAboutUs: "",
  preferredContact: ""
}

interface MultiStepContactFormProps {
  title?: string
  description?: string
  onSubmit?: (data: FormData) => void
}

export function MultiStepContactForm({
  title = "Get Started with Peak Emulsions",
  description = "Tell us about your project and we'll provide a customized solution for your emulsion needs.",
  onSubmit
}: MultiStepContactFormProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const toast = useToastActions()

  // Save form data to localStorage
  useEffect(() => {
    localStorage.setItem('contactFormData', JSON.stringify(formData))
  }, [formData])

  // Load form data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('contactFormData')
    if (savedData) {
      try {
        setFormData(JSON.parse(savedData))
      } catch (e) {
        console.error('Error loading saved form data:', e)
      }
    }
  }, [])

  const updateFormData = (field: keyof FormData, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }))
    }
  }

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {}

    switch (step) {
      case 1:
        if (!formData.firstName.trim()) newErrors.firstName = "First name is required"
        if (!formData.lastName.trim()) newErrors.lastName = "Last name is required"
        if (!formData.email.trim()) newErrors.email = "Email is required"
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email format"
        if (!formData.company.trim()) newErrors.company = "Company is required"
        break
      case 2:
        if (!formData.industry) newErrors.industry = "Industry is required"
        if (!formData.companySize) newErrors.companySize = "Company size is required"
        if (!formData.projectType) newErrors.projectType = "Project type is required"
        break
      case 3:
        if (!formData.productType) newErrors.productType = "Product type is required"
        if (!formData.throughputRequirement) newErrors.throughputRequirement = "Throughput requirement is required"
        break
      case 4:
        if (!formData.timeline) newErrors.timeline = "Timeline is required"
        if (!formData.budget) newErrors.budget = "Budget range is required"
        break
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 5))
    } else {
      toast.error("Please correct the errors", "Fill in all required fields to continue.")
    }
  }

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1))
  }

  const handleSubmit = async () => {
    if (!validateStep(4)) return

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))

      if (onSubmit) {
        onSubmit(formData)
      }

      setIsComplete(true)
      localStorage.removeItem('contactFormData')
      toast.success("Form submitted successfully!", "We'll be in touch within 24 hours.")
    } catch (error) {
      toast.error("Submission failed", "Please try again or contact us directly.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => updateFormData('firstName', e.target.value)}
                  className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500 ${
                    errors.firstName ? 'border-red-500' : 'border-brand-neutral-300'
                  }`}
                  placeholder="John"
                />
                {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => updateFormData('lastName', e.target.value)}
                  className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500 ${
                    errors.lastName ? 'border-red-500' : 'border-brand-neutral-300'
                  }`}
                  placeholder="Smith"
                />
                {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => updateFormData('email', e.target.value)}
                className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500 ${
                  errors.email ? 'border-red-500' : 'border-brand-neutral-300'
                }`}
                placeholder="john.smith@company.com"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateFormData('phone', e.target.value)}
                  className="w-full p-3 border border-brand-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                  Job Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => updateFormData('title', e.target.value)}
                  className="w-full p-3 border border-brand-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500"
                  placeholder="Manufacturing Engineer"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                Company Name *
              </label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => updateFormData('company', e.target.value)}
                className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500 ${
                  errors.company ? 'border-red-500' : 'border-brand-neutral-300'
                }`}
                placeholder="ACME Corporation"
              />
              {errors.company && <p className="text-red-500 text-sm mt-1">{errors.company}</p>}
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                  Industry *
                </label>
                <select
                  value={formData.industry}
                  onChange={(e) => updateFormData('industry', e.target.value)}
                  className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500 ${
                    errors.industry ? 'border-red-500' : 'border-brand-neutral-300'
                  }`}
                >
                  <option value="">Select Industry</option>
                  <option value="cosmetics">Cosmetics & Personal Care</option>
                  <option value="pharmaceutical">Pharmaceutical</option>
                  <option value="food-beverage">Food & Beverage</option>
                  <option value="chemicals">Specialty Chemicals</option>
                  <option value="biotechnology">Biotechnology</option>
                  <option value="other">Other</option>
                </select>
                {errors.industry && <p className="text-red-500 text-sm mt-1">{errors.industry}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                  Company Size *
                </label>
                <select
                  value={formData.companySize}
                  onChange={(e) => updateFormData('companySize', e.target.value)}
                  className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500 ${
                    errors.companySize ? 'border-red-500' : 'border-brand-neutral-300'
                  }`}
                >
                  <option value="">Select Size</option>
                  <option value="startup">Startup (1-10 employees)</option>
                  <option value="small">Small (11-50 employees)</option>
                  <option value="medium">Medium (51-500 employees)</option>
                  <option value="large">Large (500+ employees)</option>
                </select>
                {errors.companySize && <p className="text-red-500 text-sm mt-1">{errors.companySize}</p>}
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => updateFormData('location', e.target.value)}
                className="w-full p-3 border border-brand-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500"
                placeholder="City, Country"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                Project Type *
              </label>
              <select
                value={formData.projectType}
                onChange={(e) => updateFormData('projectType', e.target.value)}
                className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500 ${
                  errors.projectType ? 'border-red-500' : 'border-brand-neutral-300'
                }`}
              >
                <option value="">Select Project Type</option>
                <option value="new-product">New Product Development</option>
                <option value="process-improvement">Process Improvement</option>
                <option value="scale-up">Production Scale-up</option>
                <option value="equipment-replacement">Equipment Replacement</option>
                <option value="research">Research & Development</option>
              </select>
              {errors.projectType && <p className="text-red-500 text-sm mt-1">{errors.projectType}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                Current Process
              </label>
              <textarea
                value={formData.currentProcess}
                onChange={(e) => updateFormData('currentProcess', e.target.value)}
                className="w-full p-3 border border-brand-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500"
                rows={3}
                placeholder="Describe your current emulsion process or challenges..."
              />
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                Product Type *
              </label>
              <select
                value={formData.productType}
                onChange={(e) => updateFormData('productType', e.target.value)}
                className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500 ${
                  errors.productType ? 'border-red-500' : 'border-brand-neutral-300'
                }`}
              >
                <option value="">Select Product Type</option>
                <option value="oil-in-water">Oil-in-Water Emulsion</option>
                <option value="water-in-oil">Water-in-Oil Emulsion</option>
                <option value="multiple">Multiple Emulsion</option>
                <option value="suspension">Suspension</option>
                <option value="other">Other</option>
              </select>
              {errors.productType && <p className="text-red-500 text-sm mt-1">{errors.productType}</p>}
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                  Target Droplet Size
                </label>
                <select
                  value={formData.dropletSize}
                  onChange={(e) => updateFormData('dropletSize', e.target.value)}
                  className="w-full p-3 border border-brand-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500"
                >
                  <option value="">Select Range</option>
                  <option value="1-5">1-5 μm (Nano-emulsion)</option>
                  <option value="5-20">5-20 μm (Fine emulsion)</option>
                  <option value="20-50">20-50 μm (Standard)</option>
                  <option value="50-100">50-100 μm (Coarse)</option>
                  <option value="custom">Custom requirement</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                  Throughput Requirement *
                </label>
                <select
                  value={formData.throughputRequirement}
                  onChange={(e) => updateFormData('throughputRequirement', e.target.value)}
                  className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500 ${
                    errors.throughputRequirement ? 'border-red-500' : 'border-brand-neutral-300'
                  }`}
                >
                  <option value="">Select Throughput</option>
                  <option value="lab">Lab Scale (&lt; 10 L/day)</option>
                  <option value="pilot">Pilot Scale (10-100 L/day)</option>
                  <option value="small">Small Production (100-1,000 L/day)</option>
                  <option value="medium">Medium Production (1,000-10,000 L/day)</option>
                  <option value="large">Large Production (&gt; 10,000 L/day)</option>
                </select>
                {errors.throughputRequirement && <p className="text-red-500 text-sm mt-1">{errors.throughputRequirement}</p>}
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                Quality Standards (Select all that apply)
              </label>
              <div className="grid md:grid-cols-2 gap-3">
                {['FDA/cGMP', 'EU GMP', 'ISO 9001', 'HACCP', 'Organic/Natural', 'Kosher/Halal'].map((standard) => (
                  <label key={standard} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.qualityStandards.includes(standard)}
                      onChange={(e) => {
                        const current = formData.qualityStandards
                        if (e.target.checked) {
                          updateFormData('qualityStandards', [...current, standard])
                        } else {
                          updateFormData('qualityStandards', current.filter(s => s !== standard))
                        }
                      }}
                      className="rounded text-brand-primary-600 focus:ring-brand-primary-500"
                    />
                    <span className="text-sm text-brand-neutral-700">{standard}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                  Project Timeline *
                </label>
                <select
                  value={formData.timeline}
                  onChange={(e) => updateFormData('timeline', e.target.value)}
                  className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500 ${
                    errors.timeline ? 'border-red-500' : 'border-brand-neutral-300'
                  }`}
                >
                  <option value="">Select Timeline</option>
                  <option value="immediate">Immediate (&lt; 1 month)</option>
                  <option value="short">Short-term (1-3 months)</option>
                  <option value="medium">Medium-term (3-6 months)</option>
                  <option value="long">Long-term (6+ months)</option>
                  <option value="flexible">Flexible</option>
                </select>
                {errors.timeline && <p className="text-red-500 text-sm mt-1">{errors.timeline}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                  Budget Range *
                </label>
                <select
                  value={formData.budget}
                  onChange={(e) => updateFormData('budget', e.target.value)}
                  className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500 ${
                    errors.budget ? 'border-red-500' : 'border-brand-neutral-300'
                  }`}
                >
                  <option value="">Select Budget Range</option>
                  <option value="under-100k">Under $100K</option>
                  <option value="100k-500k">$100K - $500K</option>
                  <option value="500k-1m">$500K - $1M</option>
                  <option value="1m-plus">$1M+</option>
                  <option value="discuss">Prefer to discuss</option>
                </select>
                {errors.budget && <p className="text-red-500 text-sm mt-1">{errors.budget}</p>}
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                Priority Level
              </label>
              <div className="grid md:grid-cols-3 gap-3">
                {['low', 'medium', 'high'].map((level) => (
                  <label key={level} className="flex items-center gap-2 p-3 border border-brand-neutral-300 rounded-lg hover:bg-brand-neutral-50 cursor-pointer">
                    <input
                      type="radio"
                      name="priority"
                      value={level}
                      checked={formData.priority === level}
                      onChange={(e) => updateFormData('priority', e.target.value)}
                      className="text-brand-primary-600 focus:ring-brand-primary-500"
                    />
                    <span className="text-sm font-medium text-brand-neutral-700 capitalize">{level} Priority</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                Specific Requirements
              </label>
              <textarea
                value={formData.specificRequirements}
                onChange={(e) => updateFormData('specificRequirements', e.target.value)}
                className="w-full p-3 border border-brand-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500"
                rows={4}
                placeholder="Any specific technical requirements, constraints, or additional information..."
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                  How did you hear about us?
                </label>
                <select
                  value={formData.heardAboutUs}
                  onChange={(e) => updateFormData('heardAboutUs', e.target.value)}
                  className="w-full p-3 border border-brand-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500"
                >
                  <option value="">Select Source</option>
                  <option value="search">Search Engine</option>
                  <option value="referral">Referral</option>
                  <option value="trade-show">Trade Show</option>
                  <option value="social-media">Social Media</option>
                  <option value="publication">Industry Publication</option>
                  <option value="partner">Partner/Distributor</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-neutral-900 mb-2">
                  Preferred Contact Method
                </label>
                <select
                  value={formData.preferredContact}
                  onChange={(e) => updateFormData('preferredContact', e.target.value)}
                  className="w-full p-3 border border-brand-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500"
                >
                  <option value="">Select Preference</option>
                  <option value="email">Email</option>
                  <option value="phone">Phone Call</option>
                  <option value="video">Video Conference</option>
                  <option value="in-person">In-Person Meeting</option>
                </select>
              </div>
            </div>
          </div>
        )

      case 5:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-brand-neutral-900 mb-4">Review Your Information</h3>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-brand-neutral-800 mb-2">Contact Information</h4>
                  <div className="text-sm text-brand-neutral-600 space-y-1">
                    <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
                    <p><strong>Email:</strong> {formData.email}</p>
                    <p><strong>Phone:</strong> {formData.phone || 'Not provided'}</p>
                    <p><strong>Company:</strong> {formData.company}</p>
                    <p><strong>Title:</strong> {formData.title || 'Not provided'}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-brand-neutral-800 mb-2">Company Details</h4>
                  <div className="text-sm text-brand-neutral-600 space-y-1">
                    <p><strong>Industry:</strong> {formData.industry}</p>
                    <p><strong>Size:</strong> {formData.companySize}</p>
                    <p><strong>Location:</strong> {formData.location || 'Not provided'}</p>
                    <p><strong>Project Type:</strong> {formData.projectType}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-brand-neutral-800 mb-2">Technical Requirements</h4>
                  <div className="text-sm text-brand-neutral-600 space-y-1">
                    <p><strong>Product Type:</strong> {formData.productType}</p>
                    <p><strong>Droplet Size:</strong> {formData.dropletSize || 'Not specified'}</p>
                    <p><strong>Throughput:</strong> {formData.throughputRequirement}</p>
                    <p><strong>Quality Standards:</strong> {formData.qualityStandards.join(', ') || 'None selected'}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-brand-neutral-800 mb-2">Timeline & Budget</h4>
                  <div className="text-sm text-brand-neutral-600 space-y-1">
                    <p><strong>Timeline:</strong> {formData.timeline}</p>
                    <p><strong>Budget:</strong> {formData.budget}</p>
                    <p><strong>Priority:</strong> {formData.priority || 'Not specified'}</p>
                  </div>
                </div>
              </div>
            </div>

            {formData.specificRequirements && (
              <div>
                <h4 className="font-medium text-brand-neutral-800 mb-2">Additional Requirements</h4>
                <p className="text-sm text-brand-neutral-600 p-3 bg-brand-neutral-50 rounded-lg">
                  {formData.specificRequirements}
                </p>
              </div>
            )}
          </div>
        )

      default:
        return null
    }
  }

  if (isComplete) {
    return (
      <section className="section-padding bg-gradient-to-br from-green-50 to-brand-primary-50">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8"
            >
              <Check className="w-10 h-10 text-white" />
            </motion.div>
            <h2 className="text-3xl font-bold text-brand-neutral-900 mb-4">
              Thank you for your interest!
            </h2>
            <p className="text-xl text-brand-neutral-700 mb-8">
              We've received your project details and will be in touch within 24 hours with a customized solution proposal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={() => window.location.reload()}>
                Submit Another Request
              </Button>
              <Button variant="secondary">
                <Calendar className="w-4 h-4 mr-2" />
                Schedule a Call
              </Button>
            </div>
          </motion.div>
        </Container>
      </section>
    )
  }

  return (
    <section className="section-padding bg-gradient-to-br from-brand-neutral-50 to-brand-primary-50/20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-section-title text-brand-neutral-900 mb-6">
            {title}
          </h2>
          <p className="text-xl text-brand-neutral-700 leading-relaxed">
            {description}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Progress Indicator */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div
                    className={`
                      w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300
                      ${currentStep > step.id
                        ? 'bg-green-500 text-white'
                        : currentStep === step.id
                        ? 'bg-brand-primary-500 text-white'
                        : 'bg-brand-neutral-200 text-brand-neutral-600'
                      }
                    `}
                  >
                    {currentStep > step.id ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      step.icon
                    )}
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`
                        h-1 w-12 mx-4 transition-all duration-300
                        ${currentStep > step.id
                          ? 'bg-green-500'
                          : 'bg-brand-neutral-200'
                        }
                      `}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-brand-neutral-900">
                {steps[currentStep - 1]?.title}
              </h3>
              <p className="text-brand-neutral-600">
                {steps[currentStep - 1]?.description}
              </p>
            </div>
          </div>

          {/* Form Content */}
          <motion.div
            className="bg-white rounded-2xl p-8 shadow-lg border border-brand-neutral-200"
            layout
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {renderStepContent()}
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center mt-8">
              <Button
                variant="secondary"
                onClick={prevStep}
                disabled={currentStep === 1}
                className={currentStep === 1 ? 'opacity-50 cursor-not-allowed' : ''}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </Button>

              <div className="text-sm text-brand-neutral-600">
                Step {currentStep} of {steps.length}
              </div>

              {currentStep < 5 ? (
                <Button onClick={nextStep}>
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="bg-green-600 hover:bg-green-700"
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                      />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4 mr-2" />
                      Submit Request
                    </>
                  )}
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}