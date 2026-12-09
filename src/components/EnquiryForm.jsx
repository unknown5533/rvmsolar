import { useState } from 'react'

const maxResumeBytes = 10 * 1024 * 1024
const resumeExtensions = /\.(pdf|doc|docx)$/i
const resumeMimeTypes = new Set(['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'])

export default function EnquiryForm({ context = 'general' }) {
  const [submitted, setSubmitted] = useState(false)
  const [resumeName, setResumeName] = useState('')
  const [fileError, setFileError] = useState('')

  function handleResumeChange(event) {
    const file = event.target.files?.[0]
    setSubmitted(false)
    if (!file) { setResumeName(''); setFileError(''); return }
    if (!resumeExtensions.test(file.name) || (file.type && !resumeMimeTypes.has(file.type))) {
      setFileError('Choose a PDF, DOC or DOCX file.')
      setResumeName('')
      event.target.value = ''
      return
    }
    if (file.size > maxResumeBytes) {
      setFileError('The resume must be 10 MB or smaller.')
      setResumeName('')
      event.target.value = ''
      return
    }
    setFileError('')
    setResumeName(file.name)
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity() || fileError) return
    setSubmitted(true)
  }

  return <form className="enquiry-form" onSubmit={handleSubmit}>
    <input type="hidden" name="enquiryType" value={context}/>
    <label>Name<input name="name" autoComplete="name" required maxLength={100} onChange={() => setSubmitted(false)}/></label>
    <label>Email<input name="email" type="email" autoComplete="email" required maxLength={160} onChange={() => setSubmitted(false)}/></label>
    <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={30} onChange={() => setSubmitted(false)}/></label>
    <label>How can we help?<textarea name="message" rows="5" required minLength={10} maxLength={2000} onChange={() => setSubmitted(false)}/></label>
    {context === 'careers' && <label>Resume (optional)<input name="resume" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={handleResumeChange}/></label>}
    {fileError && <p className="form-error" role="alert">{fileError}</p>}
    {resumeName && <p className="form-file-status" aria-live="polite">Selected for this session: {resumeName}. The file is not uploaded or sent.</p>}
    <button className="primary-cta" type="submit">{context === 'careers' ? 'Validate application details' : 'Validate enquiry'}</button>
    <p className="form-message" aria-live="polite">{submitted ? 'Validation passed. This static site does not upload, store or send these details.' : 'Details are validated in this browser only. Form delivery is not connected.'}</p>
  </form>
}
