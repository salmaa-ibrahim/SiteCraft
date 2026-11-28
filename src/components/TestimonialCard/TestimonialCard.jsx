import './TestimonialCard.css'

export default function TestimonialCard({ name, company, review, image }) {
  return (
    <figure className="testimonial surface">
      <blockquote>{review}</blockquote>
      <figcaption>
        {image && <img src={image} alt={`${name}`} loading="lazy" width="44" height="44" />}
        <div><strong>{name}</strong><span>{company}</span></div>
      </figcaption>
    </figure>
  )
}
