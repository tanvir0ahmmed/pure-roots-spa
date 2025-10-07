import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"
import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="md:col-span-1">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Blue%20and%20White%20Simple%20Man%20LinkedIn%20Profile%20Picture%20%282%29-9F7OauPJbMTUi8CQLF6o8oOHkCIuz1.png"
              alt="Pure Roots Logo"
              width={120}
              height={60}
              className="h-14 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-background/80 text-sm leading-relaxed">
              Bringing you 100% organic and natural products from our farms to your table.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-background/80 hover:text-background transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#products" className="text-background/80 hover:text-background transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a href="#story" className="text-background/80 hover:text-background transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#about" className="text-background/80 hover:text-background transition-colors">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Explore</h3>
            <ul className="space-y-2">
              <li>
                <a href="#projects" className="text-background/80 hover:text-background transition-colors">
                  Running Projects
                </a>
              </li>
              <li>
                <a href="#blogs" className="text-background/80 hover:text-background transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-background/80 hover:text-background transition-colors">
                  Certifications
                </a>
              </li>
              <li>
                <a href="#" className="text-background/80 hover:text-background transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-background/80">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span className="text-sm">123 Organic Farm Road, Green Valley, State 12345</span>
              </li>
              <li className="flex items-center gap-2 text-background/80">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span className="text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2 text-background/80">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <span className="text-sm">info@pureroots.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media and Copyright */}
        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/80 text-sm">© 2025 Pure Roots. All rights reserved.</p>
          <div className="flex gap-4">
            <a
              href="#"
              className="bg-background/10 hover:bg-background/20 p-2 rounded-full transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="bg-background/10 hover:bg-background/20 p-2 rounded-full transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="bg-background/10 hover:bg-background/20 p-2 rounded-full transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
