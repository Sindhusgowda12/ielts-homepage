import React from 'react'

const items = [
  {title: 'Speaking Practice', desc: 'Live speaking sessions with expert tutors.'},
  {title: 'Mock Tests', desc: 'Full-length timed mocks with detailed analytics.'},
  {title: 'AI Band Score', desc: 'Automated scoring and feedback for writing & speaking.'},
  {title: 'Personalized Study Plan', desc: 'Plans tailored to your strengths and weaknesses.'}
]

export default function Features(){
  return (
    <section id="features" className="features container">
      <h2>What We Offer</h2>
      <div className="cards">
        {items.map((it, idx) => (
          <div className="card" key={idx}>
            <div className="card-icon">🎯</div>
            <h3>{it.title}</h3>
            <p>{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
