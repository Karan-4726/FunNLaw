import React from 'react';
import { useNavigate } from 'react-router-dom';

function Hero() {
  const navigate = useNavigate();
  return (
    <div className="hero">
        {/* <div className="h ero-img-wrapper">
            <img src="../assets/hero-img.png" alt="Hero Image" className="hero-img" />
        </div> */}
        <div className="hero-content">
            <h2 className="hero-title">Learn Anywhere While Having Fun!</h2>
            <div className="hero-btn">
                <button className='btn get-started-btn' onClick={() => navigate('/register')}> Get Started</button>
                <button className='btn already-member-btn' onClick={() => navigate('/login')}>Already A Member?</button>
            </div>
        </div>
    </div>
  )
}

export default Hero