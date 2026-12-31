import { useState } from 'react'
import { contactLinks, personalInfo } from '../data/portfolioData'

interface ContactSectionProps {
  onCopy: (text: string, label: string) => void
}

export function ContactSection({ onCopy }: ContactSectionProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
      onCopy(personalInfo.email, 'Email copied')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      onCopy('', 'Could not copy — copy it manually')
    }
  }

  return (
    <section className="contact-sec" id="contact">
      <div className="wrap">
        <div className="sec-head">
          <p className="sec-kicker">Get in Touch</p>
          <h2>
            Let&apos;s build
            <br />
            something solid.
          </h2>
          <p>
            Available for immediate relocation with visa sponsorship, or remote from day 1 — full-time, contract, or
            freelance.
          </p>
        </div>
        <div className="contact-grid">
          {contactLinks.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.external ? '_blank' : undefined}
              rel={contact.external ? 'noreferrer' : undefined}
              className="contact-card"
            >
              <div>
                <b>{contact.label}</b>
                {contact.label === 'WhatsApp' && <span>{personalInfo.whatsapp}</span>}
                {contact.label === 'Email' && <span>{personalInfo.email}</span>}
                {contact.label === 'LinkedIn' && <span>fares-mekherbeche</span>}
                {contact.label === 'GitHub' && <span>MetalDz</span>}
                {contact.label === 'NPM' && <span>@alpha.consultings/eloquent-orm.js</span>}
                {contact.label === 'Mintlify Docs' && <span>alphaconsultings.mintlify.app</span>}
              </div>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </div>
        <div style={{ marginTop: 22 }}>
          <button className="btn btn-ghost" type="button" onClick={handleCopy}>
            {copied ? '✓ Copied' : 'Copy Email'}
          </button>
        </div>
      </div>
    </section>
  )
}
