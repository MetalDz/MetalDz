const words = [
  'TypeScript',
  'Node.js',
  'React.js',
  'React Native',
  'PostgreSQL',
  'MongoDB',
  'AI Agents',
  'MCP Servers',
  'REST APIs',
  'Tailwind CSS',
  'Figma',
  'Open Source',
]

export function Marquee() {
  const row = [...words, ...words]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((word, i) => (
          <span key={i}>
            {word} <i>◆</i>
          </span>
        ))}
      </div>
    </div>
  )
}
