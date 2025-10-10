import React from 'react';
import'./intro.css';
const Intro = () => {
  return (
    <section id="intro">
        <div className='introContent'>
            <span className='hello'>Hello,</span>  
            <span className='introText'>I'm 
              <span className='introName'> Lavisha Priya D Almeida</span>
              <br/>“CSE Student | Passionate About Code, Data, and Innovation”
            </span>  
            <p className='introPara'>I am a Computer Science and Engineering student<br/>passionate about coding, working with data, and creating innovative solutions that make an impact.</p>
        </div>        
    </section>
  )
}

export default Intro;