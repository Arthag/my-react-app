const services = ["React","TypeScript","HTML","TailwindCSS","JavaScript","Forever young"];

function Services() {
  return (
    <section id="services" className="gap-2">
      <h2>Services</h2>
      <ul className="m-0 flex list-none flex-wrap justify-center gap-2 p-0">
        {services.map((service) => (
          <li key={service} className="service-badge">{service}</li>
        ))}
      </ul>
    </section>
  )
}

export default Services
