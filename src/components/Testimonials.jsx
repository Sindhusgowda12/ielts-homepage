import React from 'react'

const reviews = [
  {name: 'Aisha K.', text: 'I improved from 6.0 to 7.5 in 3 months. The mock tests were a game-changer.'},
  {name: 'Rohit S.', text: 'Excellent speaking practice sessions. Tutors are supportive and focused.'},
  {name: 'Maya P.', text: 'AI feedback helped me identify recurring errors in my essays.'}
]

export default function Testimonials(){
  return (
    <section id="testimonials" className="testimonials container">
      <h2>Student Testimonials</h2>
      <div className="reviews">
        {reviews.map((r, i) => (
          <blockquote className="review" key={i}>
            <p>“{r.text}”</p>
            <footer>- {r.name}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  )
}
