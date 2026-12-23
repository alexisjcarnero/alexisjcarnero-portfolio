import { useId, useState, type FormEvent } from 'react'
import { getContent } from '../../content'
import {
  contactAvailable,
  contactSchema,
  submitContact,
  type FieldError,
  type SubmitResult,
} from '../../services/contact'

const fields = [
  { name: 'name', type: 'text', autoComplete: 'name', required: true },
  { name: 'email', type: 'email', autoComplete: 'email', required: true },
  { name: 'subject', type: 'text', autoComplete: 'off', required: false },
  { name: 'message', type: 'textarea', autoComplete: 'off', required: true },
] as const

type FieldName = (typeof fields)[number]['name']
type Errors = Partial<Record<FieldName, FieldError>>
type Status = 'idle' | 'sending' | 'invalid' | Exclude<SubmitResult, 'unavailable'>

export function ContactForm() {
  const { form } = getContent().contact
  const id = useId()
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const available = contactAvailable()
  const sending = status === 'sending'

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (sending) return
    const element = event.currentTarget
    const parsed = contactSchema.safeParse(Object.fromEntries(new FormData(element)))
    if (!parsed.success) {
      const found: Errors = {}
      for (const issue of parsed.error.issues) {
        found[issue.path[0] as FieldName] ??= issue.message as FieldError
      }
      setErrors(found)
      setStatus('invalid')
      const first = fields.find((field) => found[field.name])
      if (first) element.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus()
      return
    }
    setErrors({})
    setStatus('sending')
    const result = await submitContact(parsed.data)
    if (result === 'sent') element.reset()
    setStatus(result === 'unavailable' ? 'error' : result)
  }

  const message = available ? (status === 'idle' ? '' : form.status[status]) : form.status.unavailable

  return (
    <form className="contact-form" noValidate onSubmit={onSubmit} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="border-b border-rule text-center font-typewriter uppercase">
        {form.title}
      </h2>

      {fields.map(({ name, type, autoComplete, required }) => {
        const error = errors[name]
        const props = {
          id: `${id}-${name}`,
          name,
          autoComplete,
          required,
          disabled: !available,
          readOnly: sending,
          className: 'contact-form__field',
          'aria-invalid': error ? true : undefined,
          'aria-describedby': error ? `${id}-${name}-error` : undefined,
        }
        return (
          <div key={name} className="mt-2 text-left text-base">
            <label htmlFor={props.id}>{form.labels[name]}</label>
            {type === 'textarea' ? <textarea rows={4} {...props} /> : <input type={type} {...props} />}
            {error && (
              <p id={`${id}-${name}-error`} className="mt-1 font-bold">
                <span aria-hidden="true">✕ </span>
                {form.errors[error]}
              </p>
            )}
          </div>
        )
      })}

      <div className="contact-form__trap" aria-hidden="true">
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <button type="submit" className="contact-form__submit" disabled={!available || sending}>
        {sending ? form.status.sending : form.submit}
      </button>

      {/* Siempre presente, para que los lectores de pantalla anuncien los cambios. */}
      <p role="status" className="mt-3 text-center font-bold">
        {message}
      </p>
    </form>
  )
}
