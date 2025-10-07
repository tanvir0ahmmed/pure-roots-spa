"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Calendar, Clock, User } from "lucide-react"

const blogs = [
  {
    id: 1,
    title: "The Benefits of Organic Farming",
    excerpt:
      "Discover how organic farming practices contribute to healthier soil, better nutrition, and a sustainable future for agriculture.",
    image: "/organic-farming-field-with-crops.jpg",
    author: "Dr. Priya Sharma",
    date: "March 15, 2024",
    readTime: "5 min read",
    content: `Organic farming has emerged as a crucial practice in modern agriculture, offering numerous benefits for both the environment and human health. Unlike conventional farming, organic methods avoid synthetic pesticides and fertilizers, relying instead on natural processes and materials.

The soil health in organic farms is significantly better, with higher levels of beneficial microorganisms and improved water retention. This leads to more resilient crops that can better withstand droughts and pests naturally.

From a nutritional standpoint, studies have shown that organic produce often contains higher levels of certain nutrients and antioxidants. The absence of chemical residues also means cleaner, safer food for consumers.

Environmental benefits include reduced water pollution, better biodiversity, and lower carbon emissions. Organic farms act as carbon sinks, helping to combat climate change while producing nutritious food.

At Pure Roots, we're committed to these practices, ensuring that every product we offer contributes to a healthier planet and healthier you.`,
  },
  {
    id: 2,
    title: "Traditional Spices: Health Benefits You Should Know",
    excerpt:
      "Explore the incredible health benefits of traditional spices like turmeric, cumin, and coriander that have been used for centuries.",
    image: "/colorful-traditional-spices-display.jpg",
    author: "Chef Rajesh Kumar",
    date: "March 10, 2024",
    readTime: "7 min read",
    content: `Traditional spices have been treasured for millennia, not just for their ability to enhance flavor, but for their remarkable health properties. Modern science is now validating what ancient wisdom has always known.

Turmeric, with its active compound curcumin, is a powerful anti-inflammatory agent. It supports joint health, aids digestion, and may even help prevent certain chronic diseases. Our organic turmeric powder retains maximum curcumin content through careful processing.

Cumin is rich in iron and aids digestion significantly. It helps regulate blood sugar levels and has antimicrobial properties. The earthy flavor of our premium cumin powder comes from careful roasting and grinding.

Coriander seeds are packed with antioxidants and have been shown to help lower blood sugar and cholesterol levels. The fresh, citrusy notes in our coriander powder come from using only the finest quality seeds.

Chili peppers contain capsaicin, which boosts metabolism and has pain-relieving properties. Our chili powder provides the perfect heat while maintaining all these beneficial compounds.

Incorporating these spices into your daily cooking is an easy way to boost your health naturally. At Pure Roots, we ensure that our spices retain their full nutritional value through traditional processing methods.`,
  },
  {
    id: 3,
    title: "From Farm to Table: Our Quality Assurance Process",
    excerpt:
      "Learn about the rigorous quality checks and sustainable practices we follow to bring you the purest products.",
    image: "/quality-control-in-food-processing-facility.jpg",
    author: "Anita Desai",
    date: "March 5, 2024",
    readTime: "6 min read",
    content: `Quality assurance at Pure Roots isn't just a process—it's our promise to you. From the moment a seed is planted to when our product reaches your kitchen, every step is carefully monitored and controlled.

Our journey begins with selecting the right farmers who share our commitment to organic practices. We work closely with them, providing support and ensuring they follow sustainable farming methods without synthetic chemicals.

During harvest, timing is crucial. We harvest at peak ripeness to ensure maximum flavor and nutritional content. Our team inspects every batch, selecting only the finest produce.

Processing is done in our certified facilities where hygiene and quality are paramount. For our spices, we use traditional grinding methods that preserve natural oils and aromas. Our cold-pressed oils maintain their nutritional integrity.

Multiple quality checks occur throughout processing. We test for purity, moisture content, and contamination. Our laboratory ensures that every product meets or exceeds organic certification standards.

Packaging is done in food-grade materials that preserve freshness. We use eco-friendly packaging wherever possible, aligning with our commitment to sustainability.

Finally, storage and distribution are carefully managed to maintain product quality until it reaches you. This comprehensive approach ensures that when you choose Pure Roots, you're choosing products you can trust completely.`,
  },
  {
    id: 4,
    title: "Sustainable Dairy Farming: Our Approach",
    excerpt:
      "Understanding how we maintain ethical and sustainable practices in our dairy operations while ensuring premium quality.",
    image: "/happy-cows-in-green-pasture-dairy-farm.jpg",
    author: "Vikram Singh",
    date: "February 28, 2024",
    readTime: "8 min read",
    content: `Sustainable dairy farming is at the heart of our operations at Pure Roots. We believe that happy, healthy cows produce the best quality milk, and that ethical treatment is non-negotiable.

Our cows graze on organic pastures, eating grass and organic feed free from GMOs and synthetic additives. This natural diet not only keeps them healthy but also results in milk that's richer in omega-3 fatty acids and other beneficial nutrients.

Animal welfare is our top priority. Our cows have spacious, clean living areas and access to outdoor pastures. We maintain low stress levels through gentle handling and regular veterinary care. Happy cows are productive cows.

We've implemented modern, hygienic milking facilities that are comfortable for the animals and ensure the highest quality milk. Immediate cooling and processing preserve freshness and nutritional value.

Environmental sustainability is integrated into every aspect. We use cow manure as natural fertilizer for our crops, creating a closed-loop system. Water conservation measures and renewable energy sources reduce our environmental footprint.

Our dairy products—from fresh milk to ghee—reflect this commitment to quality and sustainability. When you choose Pure Roots dairy, you're supporting ethical farming practices and getting products that are pure, nutritious, and delicious.

We're proud to set new standards in dairy farming, proving that it's possible to produce excellent products while respecting animals and the environment.`,
  },
]

export default function BlogSection() {
  const [selectedBlog, setSelectedBlog] = useState<(typeof blogs)[0] | null>(null)

  return (
    <section id="blogs" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Latest from Our Blog</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Insights, stories, and knowledge about organic farming, health, and sustainability
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {blogs.map((blog) => (
            <Card
              key={blog.id}
              className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer flex flex-col"
              onClick={() => setSelectedBlog(blog)}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={blog.image || "/placeholder.svg"}
                  alt={blog.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="pt-6 flex-1">
                <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2">{blog.title}</h3>
                <p className="text-muted-foreground text-sm line-clamp-3 mb-4">{blog.excerpt}</p>
                <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{blog.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{blog.readTime}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="pt-0">
                <Button variant="ghost" className="w-full text-primary hover:text-primary hover:bg-primary/10">
                  Read More →
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {/* Blog Details Modal */}
      <Dialog open={!!selectedBlog} onOpenChange={() => setSelectedBlog(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="relative h-64 rounded-lg overflow-hidden -mx-6 -mt-6 mb-4">
              <img
                src={selectedBlog?.image || "/placeholder.svg"}
                alt={selectedBlog?.title}
                className="w-full h-full object-cover"
              />
            </div>
            <DialogTitle className="text-3xl font-bold text-balance">{selectedBlog?.title}</DialogTitle>
            <DialogDescription className="flex flex-wrap gap-4 text-base pt-2">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{selectedBlog?.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{selectedBlog?.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{selectedBlog?.readTime}</span>
              </div>
            </DialogDescription>
          </DialogHeader>
          <div className="mt-6">
            <div className="prose prose-lg max-w-none">
              <p className="text-foreground leading-relaxed whitespace-pre-line">{selectedBlog?.content}</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
