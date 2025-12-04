export default function Services() {
  const services = [
    { title: 'Strength Training', description: 'Build muscles with guided workouts.' },
    { title: 'Personal Training', description: 'One-on-one coaching sessions.' },
    { title: 'Zumba', description: 'Fun dance workouts for fat loss.' },
    { title: 'Cardio', description: 'Boost stamina with high-intensity training.' },
    { title: 'Cafeteria', description: 'Protein shakes and healthy meals.' },
    { title: 'Sauna Bath', description: 'Detox and relax with premium sauna.' },
  ]

  return (
    <section id="services" className="section services-section">
      <h2>Our Services</h2>
      <p className="section-subtitle">We offer a complete fitness experience</p>

      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}


