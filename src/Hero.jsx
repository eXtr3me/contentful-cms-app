import heroImg from './assets/hero.svg'

const Hero = () => {
  return (
    <section className='hero'>
      <div className='hero-center'>
        <div className='hero-title'>
          <h1>Contentful CMS</h1>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Impedit,
            repellendus. Dignissimos, itaque? Adipisci accusamus blanditiis eum
            dolor vel accusantium beatae. Eligendi nesciunt, quae ipsum fugit
            quibusdam at porro earum facere.
          </p>
        </div>
        <div className='img-container'>
          <img src={heroImg} alt='woman and the browser' className='img' />
        </div>
      </div>
    </section>
  )
}

export default Hero
