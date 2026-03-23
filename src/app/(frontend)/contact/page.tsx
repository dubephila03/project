'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    careType: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Form submission logic would go here
    alert('Thank you for your inquiry. We will contact you shortly.')
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-20">
        <div className="relative h-[40vh] min-h-[350px] bg-brand">
          <Image
            src="/images/contact-hero.jpg"
            alt="Contact us"
            fill
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight">
                Contact Us
              </h1>
              <p className="mt-4 text-lg text-white/85 font-sans max-w-2xl mx-auto">
                Ready to learn more? We&apos;re here to help.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Form */}
            <div>
              <h2 className="text-2xl md:text-3xl font-serif text-foreground mb-6">
                Get in Touch
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-brand"
                    required
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-brand"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-brand"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="careType"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Type of Care Needed
                  </label>
                  <select
                    id="careType"
                    value={formData.careType}
                    onChange={(e) =>
                      setFormData({ ...formData, careType: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-brand"
                  >
                    <option value="">Select an option</option>
                    <option value="active">Active Care</option>
                    <option value="wellness">Wellness Care</option>
                    <option value="personal">Personal Care</option>
                    <option value="transition">Transition Care</option>
                    <option value="demand">Care on Demand</option>
                    <option value="specialized">Specialized Care</option>
                    <option value="other">Not sure / Other</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-brand resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-brand text-white font-semibold py-3 rounded-lg hover:bg-brand/90 transition-colors"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl md:text-3xl font-serif text-foreground mb-6">
                Contact Information
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-brand/10 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-brand" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Phone</h3>
                    <a
                      href="tel:8884045191"
                      className="text-muted-foreground hover:text-brand transition-colors"
                    >
                      (888) 404-5191
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-brand/10 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-brand" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Email</h3>
                    <a
                      href="mailto:info@ontimecare.com"
                      className="text-muted-foreground hover:text-brand transition-colors"
                    >
                      info@ontimecare.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-brand/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-brand" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Locations</h3>
                    <p className="text-muted-foreground">
                      Serving 450+ communities nationwide
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-brand/10 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-brand" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Hours</h3>
                    <p className="text-muted-foreground">
                      24/7 Care Available
                      <br />
                      Office: Mon-Fri 8am-6pm
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 bg-secondary/50 rounded-2xl">
                <h3 className="font-serif text-lg text-foreground mb-2">
                  Need Immediate Assistance?
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Our team is available 24/7 to answer your questions and help
                  you find the right care solution.
                </p>
                <a
                  href="tel:8884045191"
                  className="inline-flex items-center gap-2 bg-warm text-white font-semibold text-sm px-6 py-3 rounded-lg hover:bg-warm-dark transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
