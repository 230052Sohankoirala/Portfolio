import React from 'react';
import '../styles/Homepage.css';
import heroimage from '../assets/1.jpg';
import heroimage1 from '../assets/4.jpg';
import heroimage2 from '../assets/6.jpg';
import { SocialIcon } from 'react-social-icons';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGithub } from 'react-icons/fa';
import { SiRedux, SiFigma } from 'react-icons/si';
import { FaArrowCircleUp } from 'react-icons/fa';

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const projects = [
  {
    title: 'FitFlow',
    description: 'A fitness tracking app built with React, Redux, and stripe.',
    url: 'https://github.com/230052Sohankoirala/fitflow__G3',
  },
  {
    title: 'Netflix Clone',
    description: 'A Netflix clone built with React and Node.',
    url: 'https://github.com/230052Sohankoirala/netflix-clone-with-additional-features',
  },
 
];

const skills = [
  { name: 'HTML5', icon: <FaHtml5 /> },
  { name: 'CSS3', icon: <FaCss3Alt /> },
  { name: 'JavaScript (ES6+)', icon: <FaJs /> },
  { name: 'React', icon: <FaReact /> },
  { name: 'Redux', icon: <SiRedux /> },
  { name: 'Git & GitHub', icon: <FaGithub /> },
  { name: 'UI/UX Design', icon: '🎨' }, // emoji for fun
  { name: 'Figma', icon: <SiFigma /> },
];
const links = [
  { label: 'Home', url: '/' },
  { label: 'About', url: '#about' },
  { label: 'Projects', url: '#projects' },
  { label: 'Testimonials', url: '#testimonials' },
  { label: 'Contact', url: '#contact' },

];
const Testimonials = [
  {
    name: 'John Doe',
    quote: 'Sohan is a talented web developer with a keen eye for design. He consistently delivers exceptional results that exceed expectations.',
    url: heroimage1,
    rating: 5
  },

  {
    name: 'Jane Smith',
    quote: 'Sohan is a dedicated and hardworking individual who consistently goes the extra mile to deliver outstanding results.',
    url: heroimage2,
    rating: 4
  },

  {
    name: 'John Smith',
    quote: 'Sohan is a talented web developer with a keen eye for design. He consistently delivers exceptional results that exceed expectations.',
    url: heroimage,
    rating: 4.5
  }

]
const Homepage = () => {
  return (
    <>
      <div className='navbar'>
        <ul>
          {links.map((link, index) => <li key={index}><a href={link.url}>{link.label}</a></li>)}
        </ul>
      </div>
      <div className='homepage'>
        <div className='hero'>
          <div className='hero-text'>
            <h1 className='name'>Sohan Koirala</h1>
            <p className='title'>Web Developer · UI/UX Designer · Frontend Specialist</p>
            <div className='social-icons'>
              <SocialIcon url='https://github.com/SohanKoirala' />
              <SocialIcon url='https://www.linkedin.com/in/sohan-koirala-6b0314289/' />
              <SocialIcon url='mailto:koiralam613@gmail.com' />
            </div>
          </div>
          <div className='hero-image'>
            <img src={heroimage} alt="Sohan Koirala" className='profile-image' />
          </div>
        </div>
      </div>

      <section className='about' id='about'>
        <h2 className='about-title'>About Me</h2>
        <p className='about-text'>
          I am a passionate web developer with a strong focus on front-end development and UI/UX design.
          I have a strong background in HTML, CSS, JavaScript, and React. I am always looking
          to improve my skills and learn new technologies.
        </p>
      </section>

      <section className='projects' id='projects'>
        <h2 className='section-title'>Projects</h2>
        <div className='projects-list'>
          {projects.map((project, index) => (
            <a
              href={project.url}
              target='_blank'
              rel='noopener noreferrer'
              className='project-card'
              key={index}
            >
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </a>
          ))}
        </div>
      </section>

      <section className='skills' id='skills'>
        <h2 className='section-title'>Skills</h2>
        <ul className='skills-list'>

          {skills.map((skill, index) => (
            <li key={index} className='skill-item'>
              <span className='skill-icon'>{skill.icon}</span> {skill.name}
            </li>
          ))}
        </ul>
      </section>
      <section className='testimonials' id='testimonials'>
        <h2 className='section-title'>Testimonials</h2>
        <div className='testimonials-list'>
          {Testimonials.map((testimonial, index) => (
            <div key={index} className='testimonial-card'>
              <img src={testimonial.url} alt={testimonial.name} className='testimonial-image' />
              <p className='testimonial-quote'>{testimonial.quote}</p>
              <p className='testimonial-name'>{testimonial.name}</p>
              <div className='testimonial-stars'>
                {'★'.repeat(Math.floor(testimonial.rating))}
                {testimonial.rating % 1 !== 0 ? '½' : ''}
                {'☆'.repeat(5 - Math.ceil(testimonial.rating))}
              </div>


            </div>
          ))}
        </div>

      </section>
      <section className='contact' id='contact'>
        <div className="scroll-to-top-icon-wrapper">
          <FaArrowCircleUp className="scroll-to-top-icon" onClick={scrollToTop} />
        </div>

        <h2 className='section-title'>Contact Me</h2>
        <p className='contact-text'>
          Feel free to reach out for collaborations or just a friendly hello!
        </p>
        <a href="mailto:koiralam613@gmail.com" className='contact-email'>koiralam613@gmail.com</a>


        <footer className='footer'>
          <p>© {new Date().getFullYear()} Sohan Koirala. All rights reserved.</p>
        </footer>

      </section>
    </>
  );
};

export default Homepage;
