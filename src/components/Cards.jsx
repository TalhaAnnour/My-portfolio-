import React from 'react'
import './Portfolio.css' 

const Cards = () => {
  return (
    <section className="sec3" id="services">

            <div className='con-services'>
                <h2 className='head-service'>Services</h2>
                <div className='services'>
                    <div className='service1'>
        <div className='no_ser'>1</div>
        <h3>Front-end Development</h3>
        <p>
            I build responsive and user-friendly websites that focus on performance, accessibility 
            and clean design. <br />
            Using modern technologies like HTML, CSS, Javascript and their Frameworks, I turn ideas
            and designs into fully functional web interfaces that work smoothly across different devices
            and browsers. 
        </p>
    </div>

                    <div className='service1'>
                        <div className='no_ser'>2</div>
                        <h3>Graphic Design</h3>
                        <p>
                          I create visually engaging designs that communicate ideas clearly and effectively. From 
                          social media graphics and branding materials to promotional content, my goal is to combine
                          creativity and strategy to produce designs that capture attention and strengthen brand identity.
                        </p>
                    </div>

                    <div className='service1'>
                        <div className='no_ser'>3</div>
                        <h3>Social Media Handling</h3>
                        <p>
                          I manage social media platforms by planning content, designing posts, and maintaining
                          consistent brand communication. My focus is on increasing engagements, building audience
                          trust, and ensuring that every post aligns with brand's goals and message.
                        </p>
                    </div>
                </div>
            </div>

        </section>
  )
}

export default Cards