import { useEffect, useRef, useState } from 'react'
import { projects } from '../data/portfolioData'
import { usePackageStats } from '../hooks/usePackageStats'
import { SectionHeading } from './SectionHeading'

function TypingCode({ code }: { code: string }) {
  const [visibleCode, setVisibleCode] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const codeElementRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (isEditing) {
      const codeElement = codeElementRef.current
      codeElement?.focus()

      if (codeElement) {
        const range = document.createRange()
        range.selectNodeContents(codeElement)
        range.collapse(false)
        const selection = window.getSelection()
        selection?.removeAllRanges()
        selection?.addRange(range)
      }

      return
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleCode(code)
      return
    }

    let characterIndex = 0
    let typingTimeout: number
    let pauseTimeout: number | undefined

    function typeNextCharacter() {
      if (characterIndex >= code.length) {
        pauseTimeout = window.setTimeout(() => {
          setVisibleCode('')
          characterIndex = 0
          typingTimeout = window.setTimeout(typeNextCharacter, 450)
        }, 1600)
        return
      }

      characterIndex += 1
      setVisibleCode(code.slice(0, characterIndex))
      typingTimeout = window.setTimeout(typeNextCharacter, 35)
    }

    typingTimeout = window.setTimeout(typeNextCharacter, 35)

    return () => {
      window.clearTimeout(typingTimeout)
      if (pauseTimeout !== undefined) {
        window.clearTimeout(pauseTimeout)
      }
    }
  }, [code, isEditing])

  return (
    <div>
      {isEditing && (
        <div className="mb-2 flex justify-end">
          <span className="border border-accent/40 px-2 py-1 font-poppins text-[9px] font-medium uppercase tracking-[0.12em] text-accent">
            Editing - resets on blur
          </span>
        </div>
      )}
      <pre className="overflow-x-auto rounded-sm font-mono text-xs leading-6 text-gray-100 sm:text-sm">
        <code
          ref={codeElementRef}
          aria-label="Code example. Click or press Enter to edit; changes reset when you leave."
          aria-readonly={!isEditing}
          contentEditable={isEditing}
          suppressContentEditableWarning
          tabIndex={0}
          className={`block min-h-[8rem] cursor-text rounded-sm px-3 py-2 caret-accent focus:outline-none ${isEditing
            ? 'bg-white/5 ring-1 ring-accent/60 selection:bg-transparent selection:text-gray-100'
            : 'focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent'}`}
          onClick={() => setIsEditing(true)}
          onKeyDown={(event) => {
            if (!isEditing && (event.key === 'Enter' || event.key === ' ')) {
              event.preventDefault()
              setIsEditing(true)
            }
          }}
          onBlur={() => {
            setIsEditing(false)
            setVisibleCode('')
          }}
        >
          {visibleCode}
          <span
            aria-hidden="true"
            className={`ml-px inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-accent motion-reduce:hidden ${isEditing ? 'hidden' : ''}`}
          />
        </code>
      </pre>
    </div>
  )
}

export function ProjectSection() {
  const project = projects[0]
  const { version, stars, error } = usePackageStats(
    project.packageName,
    project.githubRepo,
    project.fallbackVersion,
  )
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')

  async function copyInstallCommand() {
    try {
      if (!navigator.clipboard) {
        throw new Error('Clipboard access is unavailable in this browser context.')
      }

      await navigator.clipboard.writeText(project.installCommand)
      setCopyState('copied')
    } catch (copyError: unknown) {
      setCopyState('error')
      if (copyError instanceof Error) {
        console.error('Unable to copy the installation command:', copyError)
      }
    }
  }

  return (
    <section id="projects" className="scroll-mt-24">
      <SectionHeading eyebrow="Open source">Featured Project</SectionHeading>
      <article className="grid grid-cols-1 overflow-hidden border border-stroke-accent lg:grid-cols-[1.15fr_1fr]">
        <div className="flex min-w-0 flex-col justify-center bg-fill p-6 dark:bg-[#414141] sm:p-8">
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <a
              href={project.npmUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-8 items-center gap-2 border border-stroke-accent bg-white px-3 py-1 font-poppins text-[11px] font-medium uppercase tracking-[0.1em] text-charcoal transition-colors duration-200 hover:bg-fill dark:bg-charcoal dark:text-white dark:hover:bg-[#373737]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand dark:bg-accent" />
              npm v{version}
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-8 items-center border border-stroke-accent bg-white px-3 py-1 font-poppins text-[11px] font-medium uppercase tracking-[0.1em] text-charcoal transition-colors duration-200 hover:bg-fill dark:bg-charcoal dark:text-white dark:hover:bg-[#373737]"
            >
              {stars === null ? 'GitHub' : `★ ${stars} stars`}
            </a>
          </div>

          <h3 className="break-all font-poppins text-xl font-bold text-charcoal dark:text-white sm:text-2xl">
            {project.name}
          </h3>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-text-weak dark:text-gray-200">
            {project.description}
          </p>

          <div className="mt-6 flex min-h-12 items-center justify-between gap-3 border border-stroke-accent bg-white px-4 py-2 font-mono text-xs text-charcoal dark:bg-charcoal dark:text-gray-100 sm:text-sm">
            <code className="overflow-x-auto whitespace-nowrap">$ {project.installCommand}</code>
            <button
              type="button"
              onClick={copyInstallCommand}
              className="shrink-0 border border-stroke-accent px-3 py-2 font-poppins text-[10px] font-medium uppercase tracking-[0.1em] transition-colors duration-200 hover:bg-fill dark:hover:bg-[#373737]"
              aria-label="Copy npm install command"
            >
              {copyState === 'copied' ? 'Copied' : 'Copy'}
            </button>
          </div>
          <p className="sr-only" aria-live="polite">
            {copyState === 'copied'
              ? 'Install command copied to clipboard.'
              : copyState === 'error'
                ? 'Could not copy the install command. Check browser clipboard permissions.'
                : ''}
          </p>
          {error && (
            <p className="mt-2 text-xs text-text-weak dark:text-gray-300" role="status">
              Live stats unavailable; showing the published version fallback.
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className={index === 0
                  ? 'inline-flex min-h-11 items-center justify-center bg-brand px-4 py-3 font-poppins text-xs font-medium uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-charcoal dark:hover:bg-[#373737]'
                  : 'inline-flex min-h-11 items-center justify-center border border-accent px-4 py-3 font-poppins text-xs font-medium uppercase tracking-[0.12em] text-charcoal transition-colors duration-200 hover:bg-white dark:text-white dark:hover:bg-[#373737]'}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex min-h-[320px] min-w-0 flex-col bg-charcoal p-5 text-gray-100 sm:p-7">
          <div className="mb-5 flex items-center justify-between border-b border-white/20 pb-4">
            <span className="font-poppins text-xs font-medium uppercase tracking-[0.14em] text-accent">
              Relationship example
            </span>
            <span className="font-mono text-xs text-gray-300">RoleAssignment.ts</span>
          </div>
          <TypingCode code={project.codePreview} />
        </div>
      </article>
    </section>
  )
}
