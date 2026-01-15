"use client";

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, ChevronDown, HelpCircle, MessageSquare, Filter, X } from "lucide-react"
import { Container } from "@/components/layout/Container"
import { Button } from "@/components/ui/Button"
import { useToastActions } from "@/components/ui/Toast"

interface FAQItem {
  id: string
  question: string
  answer: string
  category: string
  tags: string[]
  popular?: boolean
}

interface InteractiveFAQProps {
  title?: string
  description?: string
  faqs: FAQItem[]
  showSearch?: boolean
  showCategories?: boolean
  showPopular?: boolean
}

export function InteractiveFAQ({
  title = "Frequently Asked Questions",
  description = "Find answers to common questions about our emulsion technology, equipment, and services.",
  faqs,
  showSearch = true,
  showCategories = true,
  showPopular = true
}: InteractiveFAQProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [openItems, setOpenItems] = useState<Set<string>>(new Set())
  const [showFilters, setShowFilters] = useState(false)
  const toast = useToastActions()

  const categories = ["all", ...Array.from(new Set(faqs.map(faq => faq.category)))]
  const popularFAQs = faqs.filter(faq => faq.popular)

  const filteredFAQs = useMemo(() => {
    return faqs.filter(faq => {
      const matchesSearch = !searchTerm ||
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))

      const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [faqs, searchTerm, selectedCategory])

  const toggleItem = (id: string) => {
    setOpenItems(prev => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  const handleQuestionNotFound = () => {
    toast.info("Question not answered?", "We'll get back to you within 24 hours with a detailed response.")
  }

  const clearFilters = () => {
    setSearchTerm("")
    setSelectedCategory("all")
    setOpenItems(new Set())
  }

  return (
    <section className="section-padding bg-gradient-to-br from-brand-neutral-50 to-brand-primary-50/20">
      <Container>
        {/* Header */}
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

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto mb-12"
        >
          {/* Search Bar */}
          {showSearch && (
            <div className="relative mb-6">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-brand-neutral-400" />
              </div>
              <input
                type="text"
                placeholder="Search FAQs by keyword, category, or topic..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-12 py-4 text-lg border border-brand-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary-500 focus:border-brand-primary-500 bg-white shadow-sm"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center"
                >
                  <X className="h-5 w-5 text-brand-neutral-400 hover:text-brand-neutral-600" />
                </button>
              )}
            </div>
          )}

          {/* Filter Toggle */}
          {showCategories && (
            <div className="flex items-center justify-between">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 text-brand-neutral-600 hover:text-brand-primary-600 transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span>Filters</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>

              {(searchTerm || selectedCategory !== "all") && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-brand-primary-600 hover:text-brand-primary-700 font-medium"
                >
                  Clear all filters
                </button>
              )}
            </div>
          )}

          {/* Category Filters */}
          <AnimatePresence>
            {showFilters && showCategories && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="flex flex-wrap gap-3 pt-4">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`
                        px-4 py-2 rounded-full font-medium transition-all duration-300 capitalize
                        ${selectedCategory === category
                          ? "bg-brand-primary-500 text-white shadow-md scale-105"
                          : "bg-white text-brand-neutral-600 hover:bg-brand-primary-50 hover:text-brand-primary-600 border border-brand-neutral-200"
                        }
                      `}
                    >
                      {category === "all" ? "All Topics" : category}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <div className="max-w-4xl mx-auto grid lg:grid-cols-4 gap-8">
          {/* Popular Questions Sidebar */}
          {showPopular && popularFAQs.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-1"
            >
              <div className="bg-white rounded-xl p-6 shadow-sm border border-brand-neutral-200 sticky top-24">
                <h3 className="font-bold text-brand-neutral-900 mb-4 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-brand-primary-500" />
                  Popular Questions
                </h3>
                <div className="space-y-3">
                  {popularFAQs.slice(0, 5).map((faq) => (
                    <button
                      key={faq.id}
                      onClick={() => toggleItem(faq.id)}
                      className="text-left w-full p-3 rounded-lg hover:bg-brand-primary-50 transition-colors group"
                    >
                      <p className="text-sm text-brand-neutral-700 group-hover:text-brand-primary-700 line-clamp-2">
                        {faq.question}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* FAQ List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={showPopular && popularFAQs.length > 0 ? "lg:col-span-3" : "lg:col-span-4"}
          >
            {filteredFAQs.length > 0 ? (
              <div className="space-y-4">
                <AnimatePresence>
                  {filteredFAQs.map((faq, index) => (
                    <motion.div
                      key={faq.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="bg-white rounded-xl border border-brand-neutral-200 overflow-hidden card-hover-lift"
                    >
                      <button
                        onClick={() => toggleItem(faq.id)}
                        className="w-full p-6 text-left flex items-start justify-between gap-4 hover:bg-brand-neutral-50 transition-colors"
                      >
                        <div className="flex-1">
                          <h3 className="font-semibold text-brand-neutral-900 mb-2">
                            {faq.question}
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            <span className="px-2 py-1 bg-brand-primary-100 text-brand-primary-700 text-xs font-medium rounded-full capitalize">
                              {faq.category}
                            </span>
                            {faq.popular && (
                              <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                                Popular
                              </span>
                            )}
                          </div>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 text-brand-neutral-500 transition-transform flex-shrink-0 mt-1 ${
                            openItems.has(faq.id) ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {openItems.has(faq.id) && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-6 pt-0">
                              <div className="border-t border-brand-neutral-200 pt-4">
                                <div
                                  className="text-brand-neutral-700 leading-relaxed prose prose-sm max-w-none"
                                  dangerouslySetInnerHTML={{ __html: faq.answer }}
                                />
                                {faq.tags.length > 0 && (
                                  <div className="mt-4 pt-4 border-t border-brand-neutral-100">
                                    <p className="text-xs text-brand-neutral-500 mb-2">Related topics:</p>
                                    <div className="flex flex-wrap gap-1">
                                      {faq.tags.map(tag => (
                                        <span
                                          key={tag}
                                          className="px-2 py-1 bg-brand-neutral-100 text-brand-neutral-600 text-xs rounded"
                                        >
                                          {tag}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              /* No Results */
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <div className="w-24 h-24 mx-auto mb-6 bg-brand-neutral-100 rounded-full flex items-center justify-center">
                  <Search className="w-8 h-8 text-brand-neutral-400" />
                </div>
                <h3 className="text-xl font-semibold text-brand-neutral-900 mb-3">
                  No questions found
                </h3>
                <p className="text-brand-neutral-600 mb-6">
                  We couldn't find any FAQs matching "{searchTerm}". Try adjusting your search or browse by category.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button
                    variant="secondary"
                    onClick={clearFilters}
                  >
                    Clear Filters
                  </Button>
                  <Button onClick={handleQuestionNotFound}>
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Ask a Question
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Still Have Questions CTA */}
            {filteredFAQs.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-12 text-center p-8 bg-gradient-to-r from-brand-primary-50 to-brand-secondary-50 rounded-xl"
              >
                <h3 className="text-xl font-semibold text-brand-neutral-900 mb-3">
                  Still have questions?
                </h3>
                <p className="text-brand-neutral-700 mb-6">
                  Our experts are here to help with any specific questions about your emulsion needs.
                </p>
                <Button size="lg" onClick={handleQuestionNotFound}>
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Contact Our Experts
                </Button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

// Sample FAQ data
export const sampleFAQs: FAQItem[] = [
  {
    id: "what-is-microfluidic",
    question: "What is microfluidic emulsion technology?",
    answer: "Microfluidic emulsion technology uses precisely controlled channels at the microscale to create droplets with exceptional uniformity. Unlike traditional high-shear mixing, our technology manipulates fluids at the micron level, enabling precise control over droplet size, distribution, and formation rate. This results in <strong>95% monodispersity</strong> compared to 60-80% with conventional methods.",
    category: "technology",
    tags: ["microfluidics", "droplets", "precision", "basics"],
    popular: true
  },
  {
    id: "energy-savings",
    question: "How does your technology achieve 60% energy savings?",
    answer: "Our microfluidic approach eliminates the need for high-shear mixing, which typically requires significant energy input. Instead, we use precisely controlled pressure differentials and channel geometries to form droplets. This gentle process operates at lower pressures and temperatures, reducing energy consumption by up to 60% while improving product quality and extending ingredient stability.",
    category: "technology",
    tags: ["energy", "efficiency", "cost-savings", "sustainability"],
    popular: true
  },
  {
    id: "scalability",
    question: "Can microfluidic technology scale to industrial production volumes?",
    answer: "Absolutely. Our technology scales through parallelization - running multiple microfluidic channels simultaneously. We've successfully scaled clients from pilot batches of 50L/day to industrial production of 5,000L/day while maintaining identical droplet specifications. Our modular design allows for linear scaling by simply adding more processing units.",
    category: "production",
    tags: ["scaling", "industrial", "volume", "manufacturing"],
    popular: true
  },
  {
    id: "droplet-size-range",
    question: "What droplet size range can your equipment produce?",
    answer: "Our equipment can precisely control droplet sizes from <strong>1 to 100 micrometers</strong> with exceptional uniformity (coefficient of variation < 5%). The exact range depends on your specific formulation, but most applications fall within 5-50 micrometers. We can customize channel geometries for your specific size requirements during the design phase.",
    category: "specifications",
    tags: ["droplet-size", "range", "customization", "precision"]
  },
  {
    id: "integration-existing",
    question: "How does your equipment integrate with existing production lines?",
    answer: "Our systems are designed for seamless integration. We provide standard interfaces compatible with most industrial systems, including automated controls, quality monitoring, and data logging. Installation typically takes 1-2 weeks with minimal production downtime. We also offer comprehensive training and ongoing support to ensure smooth operation.",
    category: "installation",
    tags: ["integration", "existing-systems", "installation", "compatibility"]
  },
  {
    id: "quality-control",
    question: "What quality control measures are built into the system?",
    answer: "Our systems include real-time particle size monitoring, automated feedback control, and comprehensive data logging. Key features include:<br><br>• Continuous droplet size measurement<br>• Automated process adjustments<br>• Complete batch traceability<br>• Integration with existing QC systems<br>• Compliance with FDA, EU, and other regulatory standards",
    category: "quality",
    tags: ["quality-control", "monitoring", "compliance", "automation"],
    popular: true
  },
  {
    id: "maintenance-requirements",
    question: "What are the maintenance requirements?",
    answer: "Our systems are designed for minimal maintenance. Routine maintenance includes:<br><br>• Weekly cleaning cycles (automated)<br>• Monthly filter replacements<br>• Quarterly calibration checks<br>• Annual comprehensive service<br><br>Most maintenance can be performed by your operators with our training. We also offer service contracts for comprehensive coverage.",
    category: "maintenance",
    tags: ["maintenance", "service", "cleaning", "calibration"]
  },
  {
    id: "cost-comparison",
    question: "How does the cost compare to traditional mixing equipment?",
    answer: "While initial capital investment may be comparable to high-end traditional equipment, the total cost of ownership is significantly lower due to:<br><br>• 60% reduction in energy costs<br>• Reduced raw material waste<br>• Lower reject rates<br>• Minimal maintenance requirements<br>• Extended equipment lifespan<br><br>Most clients see ROI within 12-18 months.",
    category: "cost",
    tags: ["cost", "ROI", "investment", "savings"]
  },
  {
    id: "training-support",
    question: "What training and support do you provide?",
    answer: "We provide comprehensive support including:<br><br>• On-site installation and commissioning<br>• Operator training (1-2 weeks)<br>• Process optimization support<br>• 24/7 technical helpline<br>• Remote diagnostics capability<br>• Ongoing formulation support<br><br>We're committed to ensuring your success with our technology.",
    category: "support",
    tags: ["training", "support", "installation", "optimization"]
  },
  {
    id: "regulatory-compliance",
    question: "Is the equipment compliant with FDA and other regulations?",
    answer: "Yes, our equipment is designed to meet or exceed all relevant regulatory standards including:<br><br>• FDA 21 CFR Part 211 (cGMP)<br>• EU GMP guidelines<br>• ISO 9001 quality standards<br>• ASME pressure vessel codes<br>• CE marking for European markets<br><br>We provide all necessary documentation for regulatory submissions.",
    category: "compliance",
    tags: ["FDA", "compliance", "regulations", "certification", "GMP"]
  }
]