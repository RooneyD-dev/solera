import React, { useState } from 'react'

export default function Reservations() {
  const [form, setForm] = useState({
    arrival: '',
    departure: '',
    adults: 2,
    children: 0,
    accommodation: 'ocean-residence',
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const handleSelectChange = (e) => {
    setForm({ ...form, accommodation: e.target.value })
  }

  const validate = () => {
    const errors = {}
    if (!form.arrival) errors.arrival = 'Arrival date required'
    if (!form.departure) errors.departure = 'Departure date required'
    if (form.adults < 1) errors.adults = 'At least 1 adult required'
    if (!form.name) errors.name = 'Name required'
    if (!form.email || !form.email.includes('@')) errors.email = 'Valid email required'
    if (!form.phone) errors.phone = 'Phone required'
    setErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitted(true)
    // Reset after 5 seconds
    setTimeout(() => setSubmitted(false), 5000)
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-white ivory font-serif">
        <section className="py-24 success-state">
          <div className="max-w-xl mx-auto text-center">
            <div className="w-16 h-16 mx-auto mb-6 bg-forest/10 rounded-2xl flex items-center justify-center">
              <svg className="w-8 h-8 text-forest" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
            </div>
            <h2 className="text-3xl font-bold text-charcoal mb-4">Enquiry Submitted</h2>
            <p className="text-charcoal/70 mb-6">Thank you for your interest in SOLÉRA. Our reservations team will contact you within 24 hours to discuss your stay.</p>
            <p className="text-charcoal/60 text-sm">A confirmation email has been sent to <span className="font-medium">{form.email}</span>.</p>
            <a href="/reservations" className="btn btn-primary mt-8">Make Another Enquiry</a>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-white ivory font-serif">
      <section className="py-24 reservation-form">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Reservation Enquiry</h2>
          <p className="text-lg text-charcoal/70 mb-12">Please complete the form below and our reservations team will contact you shortly.</p>
          
          {Object.keys(errors).length > 0 && (
            <div className="mb-6 p-4 bg-charcoal/5 rounded-lg border border-charcoal/10 text-charcoal/70">
              <ul>
                {Object.values(errors).map((err) => (
                  <li key={err}>{err}</li>
                ))}
              </ul>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">Arrival Date</label>
                <input 
                  type="date" 
                  name="arrival" 
                  value={form.arrival} 
                  onChange={handleChange} 
                  className="w-full px-4 py-3 border border-charcoal/20 rounded-lg focus:outline-none focus:border-forest transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">Departure Date</label>
                <input 
                  type="date" 
                  name="departure" 
                  value={form.departure} 
                  onChange={handleChange} 
                  className="w-full px-4 py-3 border border-charcoal/20 rounded-lg focus:outline-none focus:border-forest transition-colors"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">Adults</label>
                <select name="adults" value={form.adults} onChange={handleSelectChange} className="w-full px-4 py-3 border border-charcoal/20 rounded-lg focus:outline-none focus:border-forest transition-colors">
                  <option value={1}>1</option>
                  <option value={2}>2</option>
                  <option value={3}>3</option>
                  <option value={4}>4</option>
                  <option value={5}>5+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">Children</label>
                <select name="children" value={form.children} onChange={handleChange} className="w-full px-4 py-3 border border-charcoal/20 rounded-lg focus:outline-none focus:border-forest transition-colors">
                  <option value={0}>0</option>
                  <option value={1}>1</option>
                  <option value={2}>2</option>
                  <option value={3}>3</option>
                  <option value={4}>4</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">Accommodation Preference</label>
              <select name="accommodation" value={form.accommodation} onChange={handleSelectChange} className="w-full px-4 py-3 border border-charcoal/20 rounded-lg focus:outline-none focus:border-forest transition-colors">
                <option value="ocean-residence">The Ocean Residence</option>
                <option value="grand-beach-villa">The Grand Beach Villa</option>
                <option value="overwater-sanctuary">The Overwater Sanctuary</option>
                <option value="sunset-pool-villa">The Sunset Pool Villa</option>
                <option value="two-bedroom-island-residence">The Two-Bedroom Island Residence</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">Guest Name</label>
              <input 
                type="text" 
                name="name" 
                value={form.name} 
                onChange={handleChange} 
                className="w-full px-4 py-3 border border-charcoal/20 rounded-lg focus:outline-none focus:border-forest transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">Email</label>
              <input 
                type="email" 
                name="email" 
                value={form.email} 
                onChange={handleChange} 
                className="w-full px-4 py-3 border border-charcoal/20 rounded-lg focus:outline-none focus:border-forest transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">Phone</label>
              <input 
                type="tel" 
                name="phone" 
                value={form.phone} 
                onChange={handleChange} 
                className="w-full px-4 py-3 border border-charcoal/20 rounded-lg focus:outline-none focus:border-forest transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">Additional Message</label>
              <textarea 
                name="message" 
                value={form.message} 
                onChange={handleChange} 
                rows={3}
                className="w-full px-4 py-3 border border-charcoal/20 rounded-lg focus:outline-none focus:border-forest transition-colors"
                rows={6}
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary w-full py-4 text-lg font-medium">
              Submit Enquiry
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}