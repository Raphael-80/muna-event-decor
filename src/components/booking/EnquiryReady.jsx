import { useEffect, useRef, useState } from 'react'
import { whatsappLink } from '../../utils/whatsapp'
import Button from '../common/Button'

/** Shown after WhatsApp opens. We cannot see whether the message was sent, so we do not claim it was. */
export default function EnquiryReady({ message, onEdit }) {
  const headingRef = useRef(null)
  const [copyLabel, setCopyLabel] = useState('Copy the message')

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
    headingRef.current?.scrollIntoView({ block: 'center' })
  }, [])

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopyLabel('Message copied')
    } catch {
      setCopyLabel('Could not copy. Select the text above instead')
    }
  }

  return (
    <div>
      <h2 ref={headingRef} tabIndex={-1} className="text-title outline-none">One last step: press send in WhatsApp.</h2>
      <p className="mt-6 max-w-[52ch] text-obsidian/85">
        WhatsApp should have opened with the message below. Your enquiry reaches us only once you send it there. We will
        then reply to discuss the details. Your booking is not confirmed until we have agreed it together.
      </p>
      <p className="mt-8 border-l border-bronze pl-6 text-[0.95rem] whitespace-pre-line">{message.replaceAll('*', '')}</p>
      <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
        <Button href={whatsappLink(message)}>Open WhatsApp again</Button>
        <button type="button" onClick={copyMessage} className="line-link">
          <span aria-live="polite">{copyLabel}</span>
        </button>
        <button type="button" onClick={onEdit} className="line-link">Edit my answers</button>
      </div>
    </div>
  )
}
