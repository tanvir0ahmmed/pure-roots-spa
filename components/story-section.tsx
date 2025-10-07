"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp } from "lucide-react"

export default function StorySection() {
  const [isExpanded, setIsExpanded] = useState(false)

  const fullStory = `Pure Roots was born from a simple vision: to bring the goodness of nature directly to your table. Our journey began in the fertile lands where generations of farmers have cultivated the earth with love and respect.

We believe in the power of organic farming and sustainable practices. Every product we offer is a testament to our commitment to quality, purity, and the well-being of our customers. From the careful selection of seeds to the final packaging, we ensure that every step maintains the integrity of our products.

Our farmers work tirelessly, using traditional methods combined with modern organic practices to produce the finest quality oils, spices, and dairy products. We don't just grow crops; we nurture a legacy of health, sustainability, and trust.

At Pure Roots, we're more than just a brand – we're a family dedicated to bringing you products that are as pure as nature intended. Join us in our mission to promote healthy living and sustainable agriculture.`

  const shortStory = fullStory.split("\n\n").slice(0, 2).join("\n\n")

  return (
    <section id="story" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Our Story</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            A journey rooted in tradition, growing towards a sustainable future
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Video Section */}
          <div className="relative rounded-xl overflow-hidden shadow-2xl">
            <div className="aspect-video bg-muted">
              <video className="w-full h-full object-cover" controls poster="/organic-farm-landscape-with-farmers.jpg">
                <source src="/placeholder-video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          {/* Text Section */}
          <div>
            <div className="prose prose-lg max-w-none">
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {isExpanded ? fullStory : shortStory}
              </p>
            </div>
            <Button
              variant="outline"
              className="mt-6 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? (
                <>
                  See Less <ChevronUp className="ml-2 h-4 w-4" />
                </>
              ) : (
                <>
                  See More <ChevronDown className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
