'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'

import { Button } from '@/components/ui/button'
import { Field, FieldMessage, Input, Label, Select, Textarea } from '@/components/ui/form'
import type { InquiryFieldErrors } from '@/lib/contact/inquiry'

export function ContactForm() {
  const [errors, setErrors] = useState<InquiryFieldErrors>({})
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)
  const [sent, setSent] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrors({})
    setMessage('')
    setPending(true)
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))

    try {
      const response = await fetch('/api/contact', {
        body: JSON.stringify({ ...values, consent: values.consent === 'on' }),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
      })
      const result = (await response.json()) as {
        fieldErrors?: InquiryFieldErrors
        message?: string
        ok?: boolean
      }
      setErrors(result.fieldErrors ?? {})
      setMessage(result.message ?? (response.ok ? 'Inquiry received.' : 'The inquiry could not be sent.'))
      if (response.ok && result.ok) {
        setSent(true)
        form.reset()
      }
    } catch {
      setMessage('We could not save your inquiry. Please try again or email hello@codedway.com.')
    } finally {
      setPending(false)
    }
  }

  return (
    <form className="grid gap-6" noValidate onSubmit={submit}>
      <div aria-hidden="true" className="absolute left-[-9999px]" tabIndex={-1}>
        <Label htmlFor="contact-website">Website</Label>
        <Input autoComplete="off" id="contact-website" name="website" tabIndex={-1} />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Field>
          <Label htmlFor="contact-name">Name</Label>
          <Input aria-describedby={errors.name ? 'contact-name-error' : undefined} aria-invalid={Boolean(errors.name)} autoComplete="name" id="contact-name" name="name" required />
          {errors.name ? <FieldMessage id="contact-name-error">{errors.name}</FieldMessage> : null}
        </Field>
        <Field>
          <Label htmlFor="contact-email">Email address</Label>
          <Input aria-describedby={errors.email ? 'contact-email-error' : undefined} aria-invalid={Boolean(errors.email)} autoComplete="email" id="contact-email" name="email" required type="email" />
          {errors.email ? <FieldMessage id="contact-email-error">{errors.email}</FieldMessage> : null}
        </Field>
        <Field>
          <Label htmlFor="contact-company">Company <span className="font-normal text-ui-muted">(optional)</span></Label>
          <Input aria-describedby={errors.company ? 'contact-company-error' : undefined} aria-invalid={Boolean(errors.company)} autoComplete="organization" id="contact-company" name="company" />
          {errors.company ? <FieldMessage id="contact-company-error">{errors.company}</FieldMessage> : null}
        </Field>
        <Field>
          <Label htmlFor="contact-phone">Phone <span className="font-normal text-ui-muted">(optional)</span></Label>
          <Input aria-describedby={errors.phone ? 'contact-phone-error' : undefined} aria-invalid={Boolean(errors.phone)} autoComplete="tel" id="contact-phone" name="phone" type="tel" />
          {errors.phone ? <FieldMessage id="contact-phone-error">{errors.phone}</FieldMessage> : null}
        </Field>
      </div>

      <Field>
        <Label htmlFor="contact-topic">What would you like to discuss?</Label>
        <Select aria-describedby={errors.topic ? 'contact-topic-error' : undefined} aria-invalid={Boolean(errors.topic)} defaultValue="" id="contact-topic" name="topic" required>
          <option disabled value="">Choose a topic</option>
          <option value="new-product">A new product or service</option>
          <option value="existing-product">Improving an existing product</option>
          <option value="technical-support">Technical or platform support</option>
          <option value="other">Something else</option>
        </Select>
        {errors.topic ? <FieldMessage id="contact-topic-error">{errors.topic}</FieldMessage> : null}
      </Field>

      <Field>
        <Label htmlFor="contact-message">How can we help?</Label>
        <Textarea aria-describedby={errors.message ? 'contact-message-error' : undefined} aria-invalid={Boolean(errors.message)} id="contact-message" maxLength={6000} name="message" required rows={8} />
        {errors.message ? <FieldMessage id="contact-message-error">{errors.message}</FieldMessage> : null}
      </Field>

      <Field>
        <label className="flex items-start gap-3 text-sm leading-6 text-ui-text" htmlFor="contact-consent">
          <input aria-describedby={errors.consent ? 'contact-consent-error' : undefined} aria-invalid={Boolean(errors.consent)} className="mt-1 size-5 accent-brand-lime" id="contact-consent" name="consent" required type="checkbox" />
          <span>
            I agree that Codedway may use these details to respond to my inquiry. See the{' '}
            <Link className="font-semibold underline underline-offset-4" href="/privacy">privacy notice</Link>.
          </span>
        </label>
        {errors.consent ? <FieldMessage id="contact-consent-error">{errors.consent}</FieldMessage> : null}
      </Field>

      <div aria-live="polite" className="min-h-7 text-sm leading-6 text-ui-muted" role="status">
        {message}
      </div>
      <Button className="w-full sm:w-fit" disabled={pending || sent} size="lg" type="submit">
        {sent ? 'Inquiry sent' : pending ? 'Sending…' : 'Send inquiry'}
      </Button>
    </form>
  )
}
