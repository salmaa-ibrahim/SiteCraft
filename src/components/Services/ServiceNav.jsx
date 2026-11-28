import ArrowIcon from './ArrowIcon.jsx'

export default function ServiceNav({ onPrev, onNext, children }) {
  return (
    <div className="svc-nav">
      <div className="svc-arrows">
        <button type="button" className="svc-arrow" onClick={onPrev} aria-label="Previous service"><ArrowIcon direction="left" /></button>
        <button type="button" className="svc-arrow" onClick={onNext} aria-label="Next service"><ArrowIcon direction="right" /></button>
      </div>
      {children}
    </div>
  )
}
