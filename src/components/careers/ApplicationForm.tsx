'use client'

import { useState, type FormEvent } from 'react'

import { Button } from '@/components/ui/button'
import { Field, FieldHint, FieldMessage, Input, Label, Textarea } from '@/components/ui/form'

type FieldErrors = Partial<Record<'consent' | 'coverMessage' | 'cv' | 'email' | 'fullName' | 'linkedinUrl' | 'phone', string>>

export function ApplicationForm({ jobSlug, jobTitle }: { jobSlug: string; jobTitle: string }) {
  const [errors, setErrors] = useState<FieldErrors>({})
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)
  const [sent, setSent] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)
    setErrors({})
    setMessage('')
    const form = event.currentTarget

    try {
      const response = await fetch('/api/careers/apply', { body: new FormData(form), method: 'POST' })
      const result = (await response.json()) as { fieldErrors?: FieldErrors; message?: string; ok?: boolean }
      setErrors(result.fieldErrors ?? {})
      setMessage(result.message ?? (response.ok ? 'Application submitted.' : 'The application could not be sent.'))
      if (response.ok && result.ok) {
        setSent(true)
        form.reset()
      }
    } catch {
      setMessage('We could not send your application. Nothing was stored; please try again.')
    } finally {
      setPending(false)
    }
  }

  return (
    <form className="mt-10 grid gap-6" encType="multipart/form-data" noValidate onSubmit={submit}>
      <input name="jobSlug" type="hidden" value={jobSlug} />
      <div aria-hidden="true" className="absolute left-[-9999px]" tabIndex={-1}>
        <Label htmlFor="website">Website</Label>
        <Input autoComplete="off" id="website" name="website" tabIndex={-1} />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Field>
          <Label htmlFor="fullName">Full name</Label>
          <Input aria-describedby={errors.fullName ? 'fullName-error' : undefined} aria-invalid={Boolean(errors.fullName)} autoComplete="name" id="fullName" name="fullName" required />
          {errors.fullName ? <FieldMessage id="fullName-error">{errors.fullName}</FieldMessage> : null}
        </Field>
        <Field>
          <Label htmlFor="email">Email address</Label>
          <Input aria-describedby={errors.email ? 'email-error' : undefined} aria-invalid={Boolean(errors.email)} autoComplete="email" id="email" name="email" required type="email" />
          {errors.email ? <FieldMessage id="email-error">{errors.email}</FieldMessage> : null}
        </Field>
        <Field>
          <Label htmlFor="phone">Phone number <span className="font-normal text-ui-muted">(optional)</span></Label>
          <Input aria-describedby={errors.phone ? 'phone-error' : undefined} aria-invalid={Boolean(errors.phone)} autoComplete="tel" id="phone" name="phone" type="tel" />
          {errors.phone ? <FieldMessage id="phone-error">{errors.phone}</FieldMessage> : null}
        </Field>
        <Field>
          <Label htmlFor="linkedinUrl">LinkedIn profile <span className="font-normal text-ui-muted">(optional)</span></Label>
          <Input aria-describedby={errors.linkedinUrl ? 'linkedinUrl-error' : undefined} aria-invalid={Boolean(errors.linkedinUrl)} autoComplete="url" id="linkedinUrl" name="linkedinUrl" placeholder="https://www.linkedin.com/in/..." type="url" />
          {errors.linkedinUrl ? <FieldMessage id="linkedinUrl-error">{errors.linkedinUrl}</FieldMessage> : null}
        </Field>
      </div>

      <Field>
        <Label htmlFor="coverMessage">Cover message <span className="font-normal text-ui-muted">(optional)</span></Label>
        <Textarea aria-describedby={errors.coverMessage ? 'coverMessage-error' : undefined} aria-invalid={Boolean(errors.coverMessage)} id="coverMessage" maxLength={6000} name="coverMessage" rows={7} />
        {errors.coverMessage ? <FieldMessage id="coverMessage-error">{errors.coverMessage}</FieldMessage> : null}
      </Field>

      <Field>
        <Label htmlFor="cv">CV attachment</Label>
        <Input accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" aria-describedby={errors.cv ? 'cv-hint cv-error' : 'cv-hint'} aria-invalid={Boolean(errors.cv)} id="cv" name="cv" required type="file" />
        <FieldHint id="cv-hint">PDF or DOCX only, up to 3 MB. The file is emailed in memory and is not stored by this website.</FieldHint>
        {errors.cv ? <FieldMessage id="cv-error">{errors.cv}</FieldMessage> : null}
      </Field>

      <Field>
        <label className="flex items-start gap-3 text-sm leading-6 text-ui-text" htmlFor="consent">
          <input aria-describedby={errors.consent ? 'consent-error' : undefined} aria-invalid={Boolean(errors.consent)} className="mt-1 size-5 accent-brand-lime" id="consent" name="consent" required type="checkbox" />
          <span>I consent to Codedway emailing my application and CV to its recruitment mailbox for the {jobTitle} selection process.</span>
        </label>
        {errors.consent ? <FieldMessage id="consent-error">{errors.consent}</FieldMessage> : null}
      </Field>

      <div>
        <Button disabled={pending || sent} size="lg" type="submit">
          {pending ? 'Sending application…' : sent ? 'Application sent' : 'Send application'}
        </Button>
        {message ? <FieldMessage className="mt-4 max-w-xl" state={sent ? 'success' : 'error'}>{message}</FieldMessage> : null}
        <FieldHint className="mt-4 max-w-xl">A successful submission means the SMTP server accepted the message; final inbox delivery cannot be guaranteed.</FieldHint>
      </div>
    </form>
  )
}
