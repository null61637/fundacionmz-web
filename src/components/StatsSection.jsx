function StatsSection() {
  return (
    <section className="bg-gray-100 py-12 text-center">
      <h2 className="text-2xl font-semibold mb-8">Nuestros logros</h2>
      <div className="flex justify-center gap-10">
        <div>
          <h3 className="text-4xl font-bold text-blue-600">120+</h3>
          <p>Voluntarios</p>
        </div>
        <div>
          <h3 className="text-4xl font-bold text-blue-600">30+</h3>
          <p>Proyectos activos</p>
        </div>
        <div>
          <h3 className="text-4xl font-bold text-blue-600">5000+</h3>
          <p>Personas beneficiadas</p>
        </div>
      </div>
    </section>
  );
}

export default StatsSection;
