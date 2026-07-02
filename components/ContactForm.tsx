'use client'

import { useState } from 'react'
import { Button } from './Button'

type FormState = 'idle' | 'submitting' | 'success' | 'error'

interface FormData {
  name: string
  company: string
  email: string
  phone: string
  projectType: string
  market: string
  message: string
}

const initialData: FormData = {
  name: '',
  company: '',
  email: '',
  phone: '',
  projectType: '',
  market: '',
  message: '',
}

const projectTypes = [
  'New Construction',
  'Renovation / Fit-Out',
  'Value Engineering',
  'Spec Assistance',
  'Product Information',
  'Other',
]

const markets = [
  'Healthcare',
  'Education',
  'Corporate / Office',
  'Hospitality',
  'Performing Arts & Worship',
  'Government / Institutional',
  'Other',
]

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>(initialData)
  const [state, setState] = useState<FormState>('idle')
  const [errors, setErrors] = useState<Partial<FormData>>({})

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address'
    }
    if (!formData.message.trim()) newErrors.message = 'Tell us about your project'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setState('submitting')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        setState('success')
        setFormData(initialData)
      } else {
        setState('error')
      }
    } catch {
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
        <div className="w-14 h-14 rounded-full bg-bronze-100 flex items-center justify-center mb-6">
          <svg className="w-7 h-7 text-bronze-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-display text-2xl text-graphite-900 mb-3">Message received.</h3>
        <p className="text-limestone-500 text-sm font-sans max-w-sm leading-relaxed">
          Tim or Jason will be in touch within one business day. If your project is time-sensitive,
          call directly — numbers are in the footer.
        </p>
        <button
          onClick={() => setState('idle')}
          className="mt-8 text-sm text-bronze-500 hover:text-bronze-600 font-medium font-sans transition-colors"
        >
          Send another message
        </button>
      </div>
    )
  }

  const inputBase =
    'w-full px-4 py-3 bg-limestone-50 border rounded-sm text-sm font-sans text-graphite-900 placeholder-limestone-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-bronze-400 focus:border-transparent'
  const inputNormal = `${inputBase} border-limestone-300 hover:border-limestone-400`
  const inputError = `${inputBase} border-red-400 bg-red-50/30`

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-xs font-medium font-sans text-graphite-100 mb-2 uppercase tracking-wide">
            Name <span className="text-bronze-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            className={errors.name ? inputError : inputNormal}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 text-xs text-red-500 font-sans">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="company" className="block text-xs font-medium font-sans text-graphite-100 mb-2 uppercase tracking-wide">
            Company / Firm
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={formData.company}
            onChange={handleChange}
            placeholder="Architecture firm, GC, etc."
            className={inputNormal}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className="block text-xs font-medium font-sans text-graphite-100 mb-2 uppercase tracking-wide">
            Email <span className="text-bronze-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@firm.com"
            className={errors.email ? inputError : inputNormal}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-red-500 font-sans">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-medium font-sans text-graphite-100 mb-2 uppercase tracking-wide">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="(518) 555-0100"
            className={inputNormal}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="projectType" className="block text-xs font-medium font-sans text-graphite-100 mb-2 uppercase tracking-wide">
            Project Type
          </label>
          <select
            id="projectType"
            name="projectType"
            value={formData.projectType}
            onChange={handleChange}
            className={`${inputNormal} appearance-none cursor-pointer`}
          >
            <option value="">Select one…</option>
            {projectTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="market" className="block text-xs font-medium font-sans text-graphite-100 mb-2 uppercase tracking-wide">
            Market / Building Type
          </label>
          <select
            id="market"
            name="market"
            value={formData.market}
            onChange={handleChange}
            className={`${inputNormal} appearance-none cursor-pointer`}
          >
            <option value="">Select one…</option>
            {markets.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-medium font-sans text-graphite-100 mb-2 uppercase tracking-wide">
          Project Description <span className="text-bronze-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder="Describe your project — building type, scope, stage of design, specific product questions, or what you need from us."
          className={`${errors.message ? inputError : inputNormal} resize-none`}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-xs text-red-500 font-sans">{errors.message}</p>
        )}
      </div>

      {state === 'error' && (
        <p className="text-sm text-red-500 font-sans bg-red-50 border border-red-200 rounded-sm px-4 py-3">
          Something went wrong. Please try again, or call Tim or Jason directly.
        </p>
      )}

      <div className="flex items-center justify-between pt-1">
        <p className="text-xs text-limestone-500 font-sans">
          <span className="text-bronze-500">*</span> Required fields
        </p>
        <Button
          type="submit"
          disabled={state === 'submitting'}
          size="lg"
        >
          {state === 'submitting' ? (
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Sending…
            </span>
          ) : 'Send Message'}
        </Button>
      </div>
    </form>
  )
}
