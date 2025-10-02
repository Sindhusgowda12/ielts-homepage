// import React from 'react'

// export default function Hero(){
//   return (
//     <section className="hero container">
//       <div className="hero-left">
//         <h1>Achieve Your Target Band with Expert Coaching</h1> 
//         <p>Structured lessons, mock tests, and AI-powered feedback to boost your IELTS band score.</p>
//         <div className="hero-actions">
//           <button className="btn primary">Get Started</button>
//           <a className="btn ghost" href="#features">Learn More</a>
//         </div>
//       </div>
//       <div className="hero-right" aria-hidden>
//         <div className="banner">
//           <div className="banner-inner">
//             <h3>Upcoming Batch</h3>
//             <p>Weekend and Weekday options — limited seats</p>
//           </div>
//         </div>
//       </div>
//       <div className="hero-right">
//   <img src="/hero.jpg" alt="Students preparing for IELTS" className="hero-img" />
// </div>

//     </section>
//   )
// }

import React from 'react'

export default function Hero(){
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content container">
        <h1>Achieve Your Target Band with Expert Coaching</h1>
        <p>Structured lessons, mock tests, and AI-powered feedback to boost your IELTS band score.</p>
        <div className="hero-actions">
          <button className="btn primary">Get Started</button>
          <button className="btn ghost"><b>Learn More</b></button>
        </div>
      </div>
    </section>
  )
}
