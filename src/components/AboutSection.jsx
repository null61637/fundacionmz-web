import React from 'react';

function AboutSection() {
    return (
    <section id="sobre" className="py-20 bg-rose-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Título de sección */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Sobre Fundación MZ
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-orange-500 mx-auto"></div>
        </div>

        <div className="space-y-12">
          
          {/* Historia */}
          <div className="bg-white rounded-xl shadow-lg p-8 md:p-10">
            <h3 className="text-2xl font-bold text-blue-600 mb-4 flex items-center">
              <div className="w-2 h-8 bg-blue-600 mr-4"></div>
              Nuestra Historia
            </h3>
            <p className="text-slate-700 leading-relaxed text-lg">
              La Fundación MZ surge como una iniciativa integral que combina un centro físico de 
              neurorehabilitación con el desarrollo de un programa tecnológico llamado <strong>Alas MZ - Manos que Sanan</strong>. 
              Este programa está orientado a la creación de una plataforma web especializada que sirve como herramienta 
              de apoyo digital para la rehabilitación de personas afectadas por Accidente Cerebrovascular (ACV).
            </p>
            <p className="text-slate-700 leading-relaxed text-lg mt-4">
              El programa nace a partir de una necesidad real identificada por un profesor, profesional con amplia 
              trayectoria en el área de sistemas y educación, quien planteó la necesidad de desarrollar herramientas 
              digitales accesibles para asistir en procesos de rehabilitación neurológica, complementando el trabajo 
              presencial que se realiza en el centro.
            </p>
          </div>

          {/* Grid de Misión y Visión */}
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Misión */}
            <div className="bg-white rounded-xl shadow-lg p-8 md:p-10">
              <h3 className="text-2xl font-bold text-orange-600 mb-4 flex items-center">
                <div className="w-2 h-8 bg-orange-600 mr-4"></div>
                Nuestra Misión
              </h3>
              <p className="text-slate-700 leading-relaxed">
                Operar un centro integral de neurorehabilitación post-ACV que combine atención presencial 
                profesional con una plataforma web de apoyo, siguiendo el lema <strong>Recuperar, Aprender, Avanzar</strong>. 
                Proporcionar herramientas accesibles y efectivas que faciliten tanto el trabajo terapéutico en el 
                centro como el seguimiento autónomo del paciente en casa, con el apoyo de familiares y profesionales 
                de la salud.
              </p>
            </div>

            {/* Visión */}
            <div className="bg-white rounded-xl shadow-lg p-8 md:p-10">
              <h3 className="text-2xl font-bold text-blue-600 mb-4 flex items-center">
                <div className="w-2 h-8 bg-blue-600 mr-4"></div>
                Nuestra Visión
              </h3>
              <p className="text-slate-700 leading-relaxed">
                Convertirse en un centro de referencia en rehabilitación post-ACV a nivel regional, integrando 
                tecnología de vanguardia con atención humana especializada, expandiendo posteriormente hacia otras 
                áreas de educación especial y neurorehabilitación, estableciendo un modelo replicable para otros centros.
              </p>
            </div>
          </div>

          {/* Objetivos Generales */}
          <div className="bg-white rounded-xl shadow-lg p-8 md:p-10">
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
              <div className="w-2 h-8 bg-gradient-to-b from-blue-600 to-orange-600 mr-4"></div>
              Objetivos Generales
            </h3>
            <ul className="space-y-3">
              {[
                "Ofrecer atención integral presencial y digital especializada en rehabilitación post-ACV",
                "Facilitar el seguimiento personalizado del progreso de cada paciente tanto en el centro como en casa",
                "Proporcionar herramientas diferenciadas para pacientes, familiares y profesionales",
                "Crear un sistema sostenible mediante donaciones voluntarias y servicios del centro",
                "Establecer una base para futuras expansiones en educación especial y neurorehabilitación",
                "Generar evidencia científica sobre la efectividad de la rehabilitación asistida por tecnología"
              ].map((objetivo, index) => (
                <li key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-slate-700 leading-relaxed">{objetivo}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;