import { useState } from 'react'
import { contactLinks, personalInfo } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function ContactSection() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')

  async function copyEmail() {
    try {
      if (!navigator.clipboard) {
        throw new Error('Clipboard access is unavailable in this browser context.')
      }

      await navigator.clipboard.writeText(personalInfo.email)
      setCopyState('copied')
    } catch (error: unknown) {
      setCopyState('error')
      if (error instanceof Error) {
        console.error('Unable to copy the contact email:', error)
      }
    }
  }

  return (
    <section>
      <SectionHeading eyebrow="Get in touch">Contact</SectionHeading>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {contactLinks.map((contact) => (
          <a
            key={contact.label}
            href={contact.href}
            target={contact.external ? '_blank' : undefined}
            rel={contact.external ? 'noreferrer' : undefined}
            className="group flex min-h-16 items-center justify-between border border-stroke-light bg-white px-5 py-4 text-sm font-medium text-charcoal transition-colors duration-200 hover:border-accent hover:bg-fill dark:border-stroke-accent dark:bg-[#414141] dark:text-white dark:hover:bg-[#373737]"
          >
            <span>
              <span className="block font-poppins text-xs uppercase tracking-[0.1em]">{contact.label}</span>
              {contact.label === 'WhatsApp' && (
                <span className="mt-1 block text-xs text-text-weak dark:text-gray-300">{personalInfo.whatsapp}</span>
              )}
              {contact.label === 'Email' && (
                <span className="mt-1 block break-all text-xs text-text-weak dark:text-gray-300">{personalInfo.email}</span>
              )}
            </span>
            <span aria-hidden="true" className="ml-3 text-brand transition-transform duration-200 group-hover:translate-x-1 dark:text-accent">
              →
            </span>
          </a>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={copyEmail}
          className="border border-accent px-4 py-3 font-poppins text-xs font-medium uppercase tracking-[0.12em] text-charcoal transition-colors duration-200 hover:bg-fill dark:text-white dark:hover:bg-[#373737]"
        >
          {copyState === 'copied' ? 'Email Copied' : 'Copy Email'}
        </button>
        <p className="text-sm text-text-weak dark:text-gray-300" aria-live="polite">
          {copyState === 'error'
            ? 'Could not copy email. Check browser clipboard permissions.'
            : copyState === 'copied'
              ? 'Email address copied to clipboard.'
              : ''}
        </p>
      </div>
    </section>
  )
}
