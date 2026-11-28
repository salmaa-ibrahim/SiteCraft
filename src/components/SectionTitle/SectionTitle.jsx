import './SectionTitle.css'

export default function SectionTitle({ eyebrow, title, text, as: Tag = 'h2', align = 'left' }) {
  return (
    <header className={`section-title align-${align}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Tag>{title}</Tag>
      {text && <p>{text}</p>}
    </header>
  )
}
