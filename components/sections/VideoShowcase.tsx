"use client";

import { useState } from "react"
import { motion } from "framer-motion"
import { Play, ExternalLink } from "lucide-react"
import { Container } from "@/components/layout/Container"
import { VideoModal } from "@/components/ui/VideoModal"

interface VideoItem {
  id: string
  title: string
  description: string
  duration: string
  thumbnail: string
  videoSrc: string
  category: string
}

interface VideoShowcaseProps {
  title?: string
  description?: string
  videos: VideoItem[]
  layout?: "grid" | "carousel"
  showCategories?: boolean
}

export function VideoShowcase({
  title = "See Our Technology in Action",
  description = "Explore our microfluidic emulsion technology through detailed demonstrations and real-world applications.",
  videos,
  layout = "grid",
  showCategories = true
}: VideoShowcaseProps) {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null)
  const [activeCategory, setActiveCategory] = useState<string>("all")

  const categories = ["all", ...Array.from(new Set(videos.map(v => v.category)))]
  const filteredVideos = activeCategory === "all"
    ? videos
    : videos.filter(v => v.category === activeCategory)

  return (
    <>
      <VideoModal
        isOpen={!!selectedVideo}
        onClose={() => setSelectedVideo(null)}
        videoSrc={selectedVideo?.videoSrc || ""}
        title={selectedVideo?.title || ""}
      />

      <section className="section-padding bg-gradient-to-br from-brand-neutral-50 to-brand-primary-50/30">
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

          {/* Category Filter */}
          {showCategories && categories.length > 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap justify-center gap-3 mb-12"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`
                    px-6 py-3 rounded-full font-semibold transition-all duration-300 capitalize
                    ${activeCategory === category
                      ? "bg-brand-primary-500 text-white shadow-lg scale-105"
                      : "bg-white text-brand-neutral-600 hover:bg-brand-primary-50 hover:text-brand-primary-600 border border-brand-neutral-200"
                    }
                  `}
                >
                  {category === "all" ? "All Videos" : category}
                </button>
              ))}
            </motion.div>
          )}

          {/* Video Grid */}
          <motion.div
            layout
            className={`
              grid gap-6
              ${layout === "grid"
                ? "md:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-1 md:grid-cols-2"
              }
            `}
          >
            {filteredVideos.map((video, index) => (
              <motion.div
                key={video.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group card-elevated card-hover-lift cursor-pointer overflow-hidden"
                onClick={() => setSelectedVideo(video)}
              >
                {/* Video Thumbnail */}
                <div className="relative aspect-video overflow-hidden">
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-brand-primary-500/20 to-brand-secondary-500/20 bg-cover bg-center"
                    style={{ backgroundImage: `url(${video.thumbnail})` }}
                  />

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl"
                    >
                      <Play className="w-6 h-6 text-brand-primary-600 ml-1" />
                    </motion.div>
                  </div>

                  {/* Duration Badge */}
                  <div className="absolute top-3 right-3 px-2 py-1 bg-black/70 text-white text-xs font-semibold rounded">
                    {video.duration}
                  </div>

                  {/* Category Badge */}
                  <div className="absolute bottom-3 left-3 px-3 py-1 bg-brand-primary-500 text-white text-xs font-semibold rounded-full capitalize">
                    {video.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-brand-neutral-900 mb-3 group-hover:text-brand-primary-600 transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-brand-neutral-600 leading-relaxed line-clamp-3 mb-4">
                    {video.description}
                  </p>

                  <div className="flex items-center gap-2 text-brand-primary-600 font-semibold text-sm">
                    <span>Watch Video</span>
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Load More Button (if needed) */}
          {filteredVideos.length > 6 && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <button className="btn-shimmer px-8 py-4 bg-brand-primary-500 text-white rounded-xl font-semibold hover:bg-brand-primary-600 transition-colors">
                Load More Videos
              </button>
            </motion.div>
          )}
        </Container>
      </section>
    </>
  )
}

// Pre-defined video content for easy usage
export const sampleVideos: VideoItem[] = [
  {
    id: "process-demo",
    title: "Microfluidic Emulsion Process",
    description: "Watch our precision microfluidic technology create uniform droplets with 95% monodispersity in real-time.",
    duration: "2:45",
    thumbnail: "/images/hero-equipment.jpg",
    videoSrc: "/videos/emulsion-process.mp4",
    category: "process"
  },
  {
    id: "equipment-tour",
    title: "Equipment Overview",
    description: "Get an inside look at our advanced manufacturing equipment and see how it integrates with your existing production line.",
    duration: "3:20",
    thumbnail: "/images/hero-equipment.jpg",
    videoSrc: "/videos/hero_video.mp4",
    category: "equipment"
  },
  {
    id: "customer-case",
    title: "Customer Success Story",
    description: "See how Peak Emulsions helped a leading cosmetics company achieve 60% energy savings while improving product quality.",
    duration: "4:15",
    thumbnail: "/images/hero-equipment.jpg",
    videoSrc: "/videos/emulsion-process.mp4",
    category: "case-study"
  },
  {
    id: "quality-control",
    title: "Quality Control & Testing",
    description: "Learn about our rigorous quality control processes and how we ensure consistent results for every batch.",
    duration: "1:55",
    thumbnail: "/images/hero-equipment.jpg",
    videoSrc: "/videos/hero_video.mp4",
    category: "process"
  },
  {
    id: "installation",
    title: "Installation & Setup",
    description: "From delivery to first production run - see how quickly and easily our systems integrate into your facility.",
    duration: "3:45",
    thumbnail: "/images/hero-equipment.jpg",
    videoSrc: "/videos/emulsion-process.mp4",
    category: "equipment"
  },
  {
    id: "research-development",
    title: "R&D Capabilities",
    description: "Explore our research and development process and how we customize solutions for unique formulation challenges.",
    duration: "5:10",
    thumbnail: "/images/hero-equipment.jpg",
    videoSrc: "/videos/hero_video.mp4",
    category: "technology"
  }
]