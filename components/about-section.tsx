import { Leaf, Heart, Award, Users } from "lucide-react"

const values = [
  {
    icon: Leaf,
    title: "100% Organic",
    description: "All our products are certified organic, grown without harmful chemicals or pesticides.",
  },
  {
    icon: Heart,
    title: "Health First",
    description: "We prioritize your health by ensuring the highest quality standards in every product.",
  },
  {
    icon: Award,
    title: "Premium Quality",
    description: "From farm to table, we maintain excellence at every step of our production process.",
  },
  {
    icon: Users,
    title: "Community Driven",
    description: "Supporting local farmers and sustainable practices that benefit our entire community.",
  },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">About Pure Roots</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance">
            We are committed to delivering the finest organic products while supporting sustainable farming practices
            and empowering local communities
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <div key={index} className="text-center p-6 rounded-xl bg-card hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-16 bg-card rounded-2xl p-8 md:p-12 shadow-lg">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                To revolutionize the way people experience organic products by providing pure, natural, and sustainable
                options that enhance health and well-being.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We strive to create a positive impact on both our customers' lives and the environment through
                responsible farming practices and transparent business operations.
              </p>
            </div>
            <div className="relative h-64 md:h-80 rounded-xl overflow-hidden">
              <img src="/happy-farmers-in-organic-field.jpg" alt="Our Mission" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
