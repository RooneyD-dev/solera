import React from 'react'

export default function Contact() {
  return (
    <main className="min-h-screen bg-white ivory font-serif">
      <section className="py-24 contact-info">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-charcoal mb-4">SOLÉRA</h3>
              <p className="text-charcoal/70">A world apart. Entirely yours.</p>
              <ul className="mt-6 text-charcoal/70 space-y-2">
                <li>Private Island, Maldives</li>
                <li>Conceptual Fiction</li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-charcoal mb-4">Contact</h3>
              <p className="text-charcoal/70">enquiries@solera.com</p>
              <p className="text-charcoal/70">+960 333 1234</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-charcoal mb-4">Social</h3>
              <ul className="mt-6 text-charcoal/70 space-y-2">
                <li>Instagram</li>
                <li>Twitter</li>
                <li>Facebook</li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-charcoal mb-4">Quick Links</h3>
              <ul className="mt-6 text-charcoal/70 space-y-2">
                <li><a href="/resort" className="text-charcoal/70 hover:underline">Our Resort</a></li>
                <li><a href="/accommodation" className="text-charcoal/70 hover:underline">Villas &amp; Suites</a></li>
                <li><a href="/experiences" className="text-charcoal/70 hover:underline">Experiences</a></li>
                <li><a href="/dining" className="text-charcoal/70 hover:underline">Dining</a></li>
                <li><a href="/wellness" className="text-charcoal/70 hover:underline">Wellness</a></li>
                <li><a href="/journal" className="text-charcoal/70 hover:underline">Journal</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 contact-form">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Get in Touch</h2>
          <p className="text-lg text-charcoal/70 mb-8">We would love to hear from you. Whether you have a question, would like to make an enquiry, or are interested in partnership opportunities, please fill out the form below.</p>
          
          <form className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">Your Name</label>
              <input 
                type="text" 
                className="w-full px-4 py-3 border border-charcoal/20 rounded-lg focus:outline-none focus:border-forest transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">Email</label>
              <input 
                type="email" 
                className="w-full px-4 py-3 border border-charcoal/20 rounded-lg focus:outline-none focus:border-forest transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">Subject</label>
              <select className="w-full px-4 py-3 border border-charcoal/20 rounded-lg focus:outline-none focus:border-forest transition-colors">
                <option>General Enquiry</option>
                <option>Reservation Enquiry</option>
                <option>Dining Enquiry</option>
                <option>Spa Enquiry</option>
                <option>Partnership</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">Message</label>
              <textarea 
                rows={4}
                className="w-full px-4 py-3 border border-charcoal/20 rounded-lg focus:outline-none focus:border-forest transition-colors"
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-full py-4 text-lg font-medium">Send Message</button>
          </form>
        </div>
      </section>

      <section className="py-24 footer-bottom">
        <div className="max-w-7xl mx-auto px-4 border-t border-charcoal/10 pt-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-charcoal mb-4">SOLÉRA</h3>
              <p className="text-charcoal/70">A world apart. Entirely yours.</p>
              <p className="text-charcoal/60 text-sm">2026 SOLÉRA Private Island Resort. All rights reserved.</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-charcoal mb-4">Company</h3>
              <ul className="mt-6 text-charcoal/70 space-y-2 text-sm">
                <li><a href="/about" className="text-charcoal/70 hover:underline">About</a></li>
                <li><a href="/careers" className="text-charcoal/70 hover:underline">Careers</a></li>
                <li><a href="/press" className="text-charcoal/70 hover:underline">Press</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-charcoal mb-4">Legal</h3>
              <ul className="mt-6 text-charcoal/70 space-y-2 text-sm">
                <li><a href="/terms" className="text-charcoal/70 hover:underline">Terms &amp; Conditions</a></li>
                <li><a href="/privacy" className="text-charcoal/70 hover:underline">Privacy Policy</a></li>
                <li><a href="/cookie" className="text-charcoal/70 hover:underline">Cookie Policy</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-charcoal mb-4">Connect</h3>
              <div className="mt-6 flex gap-3">
                {/* Social links would be implemented here */}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}