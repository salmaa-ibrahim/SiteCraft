const pad = (n) => String(n).padStart(2, '0')

// Decorative: the active state is exposed through the cards (aria-current).
export default function SlideCounter({ index, total, variant = 'large' }) {
  return (
    <div className={`svc-count svc-count--${variant}`} aria-hidden="true">
      <span className="svc-count-current" key={index}>{pad(index + 1)}</span>
      <span className="svc-count-total">/ {pad(total)}</span>
    </div>
  )
}
