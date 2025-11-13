function ServicesSection() {
  const services = [
    { title: "Educación", desc: "Programas educativos para niños y adultos." },
    { title: "Salud", desc: "Campañas de prevención y asistencia médica." },
    { title: "Desarrollo comunitario", desc: "Proyectos que fortalecen comunidades locales." },
  ];

  return (
    <section className="py-16 px-6 bg-white text-center">
      <h2 className="text-3xl font-semibold mb-10">Nuestros servicios</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {services.map((s, i) => (
          <div key={i} className="p-6 border rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
            <p className="text-gray-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ServicesSection;
