"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Milk, Beef, Sparkles } from "lucide-react"

const projects = [
  {
    id: 1,
    name: "Dairy Project",
    icon: Milk,
    image: "/modern-dairy-farm.png",
    shortDesc: "Fresh milk and dairy products",
    fullDesc:
      "Our dairy project focuses on producing the highest quality milk and dairy products through ethical and sustainable practices. We maintain a state-of-the-art dairy farm where our cows are treated with care and respect.",
    details: [
      "Daily fresh milk production",
      "Organic feed for all cattle",
      "Modern milking facilities",
      "Quality testing at every stage",
      "Direct farm-to-consumer delivery",
    ],
    status: "Active",
    startDate: "2022",
  },
  {
    id: 2,
    name: "Fattening Project",
    icon: Beef,
    image: "/cattle-farm-with-healthy-livestock.jpg",
    shortDesc: "Sustainable livestock management",
    fullDesc:
      "Our fattening project implements sustainable livestock management practices to ensure healthy, well-nourished animals. We focus on natural feeding methods and humane treatment throughout the process.",
    details: [
      "Natural feeding programs",
      "Veterinary care and monitoring",
      "Spacious and clean facilities",
      "Stress-free environment",
      "Sustainable practices",
    ],
    status: "Active",
    startDate: "2021",
  },
  {
    id: 3,
    name: "Ground Spices",
    icon: Sparkles,
    image: "/colorful-ground-spices-production.jpg",
    shortDesc: "Premium spice processing",
    fullDesc:
      "Our ground spices project brings you the finest quality spices, carefully processed to retain their natural flavors and health benefits. From sourcing to grinding, every step is monitored for quality.",
    details: [
      "Direct sourcing from organic farms",
      "Traditional grinding methods",
      "No artificial additives",
      "Hygiene-certified facilities",
      "Fresh batch production",
    ],
    status: "Active",
    startDate: "2020",
  },
]

export default function ProjectSection() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null)

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Running Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Explore our active initiatives driving sustainable agriculture and quality production
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project) => {
            const Icon = project.icon
            return (
              <Card
                key={project.id}
                className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    {project.status}
                  </div>
                </div>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">{project.name}</h3>
                  </div>
                  <p className="text-muted-foreground">{project.shortDesc}</p>
                </CardContent>
                <CardFooter>
                  <Button
                    variant="outline"
                    className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                  >
                    View Project Details
                  </Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Project Details Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold flex items-center gap-3">
              {selectedProject && (
                <>
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <selectedProject.icon className="h-8 w-8 text-primary" />
                  </div>
                  {selectedProject.name}
                </>
              )}
            </DialogTitle>
            <DialogDescription className="text-base">
              Started in {selectedProject?.startDate} • Status: {selectedProject?.status}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <div className="relative h-64 rounded-lg overflow-hidden mb-6">
              <img
                src={selectedProject?.image || "/placeholder.svg"}
                alt={selectedProject?.name}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-foreground mb-6 leading-relaxed">{selectedProject?.fullDesc}</p>
            <div>
              <h4 className="font-semibold text-lg mb-4 text-foreground">Project Highlights:</h4>
              <ul className="space-y-3">
                {selectedProject?.details.map((detail, index) => (
                  <li key={index} className="flex items-start gap-3 text-muted-foreground">
                    <div className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
