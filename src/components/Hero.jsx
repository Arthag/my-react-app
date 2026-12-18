import Clickcounter from './Clickcounter';

function Hero({ content }) {
  return (
    <section id="home" className="p-2">
      <h2>Hero Section</h2>
      <Clickcounter/>
      {content ? content.map((item, index) => <p key={index}>{item.content}</p>) : null}
      <p>Now we start with React</p>
    </section>
  )
}

export default Hero