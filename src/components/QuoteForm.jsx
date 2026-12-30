import { useState } from 'react'
import { BUSINESS } from '../config'
import { whatsappLink } from '../lib/whatsapp'
import SectionHeading from './SectionHeading'

const SERVICES = [
  'Sofa & Upholstery Cleaning',
  'Carpet & Rug Cleaning',
  'Mattress Cleaning',
  'Dining Chair Cleaning',
  'Curtain & Blind Cleaning',
  'Leather Furniture Cleaning',
  'Apartment Cleaning',
  'Villa Cleaning',
  'Home Deep Cleaning',
  'Kitchen Cleaning',
  'Bathroom Cleaning',
  'Appliance Cleaning',
  'Window & Glass Cleaning',
  'Balcony & Terrace Cleaning',
  'Tile & Grout Cleaning',
  'Move-In / Move-Out Cleaning',
  'Post-Renovation Cleaning',
  'Office & Shop Cleaning',
  'Holiday Home Cleaning',
  'Regular Housekeeping',
]
const PROPERTY_TYPES = ['Apartment', 'Villa / townhouse', 'Office', 'Other']
const AREAS = [
  'Dubai Marina', 'JBR', 'Downtown Dubai', 'Business Bay', 'JLT', 'Palm Jumeirah', 'Jumeirah',
  'Dubai Hills', 'Arabian Ranches', 'Al Barsha', 'Other (add in notes)',
]

const EMPTY = { name: '', phone: '', service: '', propertyType: '', size: '', area: '', date: '', notes: '' }

// UAE mobile: 05X XXX XXXX, optionally with +971 or 00971 prefix
function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  const phone = v.phone.replace(/[\s-]/g, '')
  if (!/^(\+971|00971|0)5\d{8}$/.test(phone)) e.phone = 'Enter a UAE mobile number, for example 0555124497.'
  if (!v.service) e.service = 'Please choose a service.'
  if (!v.propertyType) e.propertyType = 'Please choose a property type.'
  if (!v.area) e.area = 'Please choose your Dubai area.'
  if (v.date && new Date(v.date) < new Date(new Date().toDateString())) e.date = 'Please choose today or a later date.'
  return e
}

function buildMessage(v) {
  return [
    'Hello Casa Fresca Cleaning, I would like a quote.',
    `Name: ${v.name}`,
    `Phone: ${v.phone}`,
    `Service: ${v.service}`,
    `Property: ${v.propertyType}${v.size ? `, ${v.size}` : ''}`,
    `Area: ${v.area}`,
    v.date ? `Preferred date: ${v.date}` : null,
    v.notes ? `Notes: ${v.notes}` : null,
  ].filter(Boolean).join('\n')
}

const field = 'mt-1.5 w-full rounded-xl border border-sky-200 bg-white px-4 py-3 text-navy placeholder:text-navy-soft/60 focus:border-sky focus:outline-none focus:ring-4 focus:ring-sky-100'

export default function QuoteForm() {
  const [v, setV] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })

  function onSubmit(e) {
    e.preventDefault()
    const errs = validate(v)
    setErrors(errs)
    if (Object.keys(errs).length) {
      setStatus('invalid')
      return
    }
    setStatus('ready')
  }

  const Err = ({ id }) => errors[id] ? <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">{errors[id]}</p> : null

  return (
    <section id="quote" className="bg-transparent py-6 sm:py-8">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <SectionHeading eyebrow="Get a quote" title="Tell us about your space" />
          <div className="-mt-6 space-y-4 text-navy-soft">
            <p>Share a few details and we will reply with a quote. Nothing is booked until we confirm with you.</p>
            <p>
              Prefer to talk? Call <a className="font-semibold text-navy underline" href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a> or message us on WhatsApp.
            </p>
          </div>
        </div>

        <form onSubmit={onSubmit} noValidate className="glow-ring rounded-3xl bg-white p-6 shadow-sm sm:p-8 lg:col-span-3">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-navy">Full name *</label>
              <input id="name" className={field} value={v.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />
              <Err id="name" />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-navy">UAE mobile number *</label>
              <input id="phone" type="tel" placeholder="05X XXX XXXX" className={field} value={v.phone} onChange={set('phone')} autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} />
              <Err id="phone" />
            </div>
            <div>
              <label htmlFor="service" className="block text-sm font-semibold text-navy">Service *</label>
              <select id="service" className={field} value={v.service} onChange={set('service')} aria-invalid={!!errors.service} aria-describedby={errors.service ? 'service-error' : undefined}>
                <option value="">Choose a service</option>
                {SERVICES.map((s) => <option key={s}>{s}</option>)}
              </select>
              <Err id="service" />
            </div>
            <div>
              <label htmlFor="propertyType" className="block text-sm font-semibold text-navy">Property type *</label>
              <select id="propertyType" className={field} value={v.propertyType} onChange={set('propertyType')} aria-invalid={!!errors.propertyType} aria-describedby={errors.propertyType ? 'propertyType-error' : undefined}>
                <option value="">Choose a type</option>
                {PROPERTY_TYPES.map((s) => <option key={s}>{s}</option>)}
              </select>
              <Err id="propertyType" />
            </div>
            <div>
              <label htmlFor="size" className="block text-sm font-semibold text-navy">Bedrooms or approximate size</label>
              <input id="size" placeholder="e.g. 2 bedrooms, about 120 m²" className={field} value={v.size} onChange={set('size')} />
            </div>
            <div>
              <label htmlFor="area" className="block text-sm font-semibold text-navy">Dubai area *</label>
              <select id="area" className={field} value={v.area} onChange={set('area')} aria-invalid={!!errors.area} aria-describedby={errors.area ? 'area-error' : undefined}>
                <option value="">Choose an area</option>
                {AREAS.map((s) => <option key={s}>{s}</option>)}
              </select>
              <Err id="area" />
            </div>
            <div>
              <label htmlFor="date" className="block text-sm font-semibold text-navy">Preferred date</label>
              <input id="date" type="date" className={field} value={v.date} onChange={set('date')} min={new Date().toISOString().slice(0, 10)} aria-invalid={!!errors.date} aria-describedby={errors.date ? 'date-error' : undefined} />
              <Err id="date" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="notes" className="block text-sm font-semibold text-navy">Additional notes</label>
              <textarea id="notes" rows="4" placeholder="Access details, pets, areas to focus on, or anything else we should know" className={field} value={v.notes} onChange={set('notes')} />
            </div>
          </div>

          <button type="submit" className="glow-frame mt-6 w-full rounded-full bg-navy px-6 py-3.5 font-semibold text-white transition hover:bg-navy-soft focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-300">
            Review my request
          </button>

          {status === 'invalid' && (
            <p role="alert" className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-800">Please correct the highlighted fields.</p>
          )}

          {status === 'ready' && (
            <div role="status" className="mt-4 rounded-xl bg-ice p-5 text-navy">
              <p className="font-semibold">Your request is ready to send.</p>
              <p className="mt-1 text-sm text-navy-soft">
                Online form submission is not connected yet, so we have not received this request. Send it to us on WhatsApp to get your quote.
              </p>
              <a
                href={whatsappLink(buildMessage(v))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center rounded-full bg-[#128C4A] px-6 py-3 font-semibold text-white hover:bg-[#0f7a40] focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
              >
                Send request on WhatsApp
              </a>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
