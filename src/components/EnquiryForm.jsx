import { useState } from 'react'

export default function EnquiryForm({ context = 'general' }) {
  const [submitted, setSubmitted] = useState(false)
  function handleSubmit(event) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    setSubmitted(true)
  }
  return <form className="enquiry-form" onSubmit={handleSubmit}>
    <input type="hidden" name="enquiryType" value={context}/>
    <label>Name<input name="name" autoComplete="name" required maxLength={100}/></label>
    <label>Email<input name="email" type="email" autoComplete="email" required maxLength={160}/></label>
    <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={30}/></label>
    <label>How can we help?<textarea name="message" rows="5" required minLength={10} maxLength={2000}/></label>
    <button className="primary-cta" type="submit">Send enquiry</button>
    <p className="form-message" aria-live="polite">{submitted ? 'Your enquiry is ready. Please contact RVM directly using the verified contact details once they are available.' : 'Enquiry form submission will be connected when a verified company contact channel is provided.'}</p>
  </form>
}
