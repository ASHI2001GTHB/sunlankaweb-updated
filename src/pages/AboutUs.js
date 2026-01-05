import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './AboutUs.css';

  const AboutUs = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);
return (
    <div className="about-us-page">

      {/* Hero Section */}
      <div className="hero-section" style={{ backgroundImage: `url('./images/aboutus/hero.jpg')` }}>
        
        <div className='abouthero1' data-aos="fade-up">
          <h1>What We Do?</h1>
          <div className="glass-image-box">
            <img src='./images/aboutus/about.png' alt="Hero" />
          </div>
        </div>
        <div className='abouthero2' data-aos="fade-up" >
          <div className='aboutherozoom'>
            <p>At SunLanka Vocational Training Centre, we deliver certified training programs that focus on equipping individuals with practical, in-demand skills tailored to the needs of today's global workforce. Our approach combines classroom-based instruction with real-world application, ensuring learners gain the confidence and experience necessary to succeed in dynamic professional environments. We are dedicated to empowering both youth and adults through hands-on education that opens doors to local and international career opportunities.
            </p>
          </div>          
        </div>
      </div>

      {/* Board of Directors */}
      <div className="members">
        <div className="director-section" data-aos="fade-in">
          <h2>Board of Directors</h2>
          <div className="directors-container">
            {[
              { name: 'Mr. Krishantha', role: 'Chairman', img: './images/aboutus/dir1.jpg' },
              { name: 'Mr. P. P. Weerasinghe', role: 'Licensee', img: './images/aboutus/dir2.jpg' },
              { name: 'Mr. R. A. Krishantha', role: 'Director', img: './images/aboutus/dir3.jpg' },
              { name: 'Mrs. Sujeewa Nilanthi', role: 'Manager', img: './images/aboutus/dir4.jpg' }
            ].map((director, i) => (
              <div className="director-card" key={i} data-aos="fade-in" data-aos-delay={i * 100}>
                <img src={director.img} alt={director.name} />
                <p>{director.name}</p>
                <p className="role">{director.role}</p>
              </div>
            ))}
          </div>
        </div>

        <div></div>

        {/* Our Staff */}
        <div className="staff-section" data-aos="fade-up">
          <h2>Our Staff</h2>
          <div className="staff-container">
            {[
              { name: 'Dilani Withanage', img: './images/aboutus/Dilani Withanage.jpg' },
              { name: 'Nishani Elvitigala', img: './images/aboutus/Nishani Elvitigala.jpg' },
              { name: 'Gayana Weerasena', img: './images/aboutus/Gayana Weerasena.jpg' },
              { name: 'Randima Edirisighe', img: './images/aboutus/Randima Edirisighe.jpg' },
              { name: 'Jayami Galbadage', img: './images/aboutus/Jayami Galbadage.jpg' },
              { name: 'Dihani Frank', img: './images/aboutus/Dihani Frank.jpg' }
            ].map((staff, i) => (
              <div className="staff-card" key={i} data-aos="flip-up" data-aos-delay={i * 150}>
                <img src={staff.img} alt={staff.name} />
                <p>{staff.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <section id="about-end" class="about-end-section" data-aos="fade-in">
        <div>
          <img src='./images/aboutus/gh.png' alt="About Us" />
        </div>
        <div>
          <h2>Join with us to make your dream a reality</h2>
          <p>
            At SunLanka Vocational Training Centre, we believe in learning by doing. Whether you’re starting fresh or upgrading your skills, we’re here to support you every step of the way.
          </p>
        </div>
        <div>
          <img src='./images/aboutus/ag.png' alt="About Us" />
        </div>
        
      </section>

    </div>
  );
};

export default AboutUs;
