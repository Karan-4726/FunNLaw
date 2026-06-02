import React from 'react'

function home() {
  return (
    <div className="home-page">
      <h1 className='home-title'>Learn, Perform and Compete</h1>
      <div className="home-container">
          <div className="home-content">
            <div className="card">
              <h2>Fact Factory</h2>
              <p>Learn Something New In The Constitution.</p>
            </div>
            <div className="card">
              <h2>Quiz Bee</h2>
              <p>Quizzes For Learning With Fun.</p>
            </div>
            <div className="card">
              <h2>Contest Rumble</h2>
              <p>Contests To Compete On A Leaderboard.</p>
            </div>
          </div>
          <div className="home-events">
            <h3>Events & Contests</h3>
            <ul>
              <li><a href="#link1">Link 1</a></li>
              <li><a href="#link2">Link 2</a></li>
              <li><a href="#link3">Link 3</a></li>
            </ul>
          </div>
        </div>
    </div>
  )
}
export default home