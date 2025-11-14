import { useState } from "react";
import { Phone, Mail, MapPin, Send } from 'lucide-react';

function ContactSection() {
  // Estado para almacenar los datos del formulario
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: ''
  });

  // Función para manejar cambios en los inputs
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Función para manejar el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Implementar lógica de envío real (email, backend, etc.)
    console.log('Formulario enviado:', formData);
    alert('Gracias por contactarnos. Te responderemos a la brevedad.');
    // Reset del formulario
    setFormData({
      nombre: '',
      email: '',
      telefono: '',
      mensaje: ''
    });
  };

  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Título de sección */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Contáctanos
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-orange-500 mx-auto mb-6"></div>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            ¿Tienes consultas sobre nuestros servicios o deseas más información? 
            Estamos aquí para ayudarte.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Columna izquierda: Información de contacto */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-6">
                Información de Contacto
              </h3>
              <div className="space-y-6">
                
                {/* Teléfono */}
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Phone className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-1">Teléfono</h4>
                    <p className="text-slate-600">+54 (387) 123-4567</p>
                    <p className="text-sm text-slate-500">Lun - Vie: 8:00 - 18:00</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <Mail className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-1">Email</h4>
                    <p className="text-slate-600">info@fundacionmz.org</p>
                    <p className="text-sm text-slate-500">Respuesta en 24-48 horas</p>
                  </div>
                </div>

                {/* Ubicación */}
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-1">Ubicación</h4>
                    <p className="text-slate-600">Salta Capital, Argentina</p>
                    <p className="text-sm text-slate-500">Visitas con cita previa</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mapa placeholder */}
            <div className="bg-gradient-to-br from-blue-100 to-orange-100 rounded-xl h-64 flex items-center justify-center">
              <div className="text-center text-slate-600">
                <MapPin className="w-16 h-16 mx-auto mb-2 opacity-50" />
                <p className="font-semibold">Mapa de ubicación</p>
                <p className="text-sm">(Integrar Google Maps)</p>
              </div>
            </div>
          </div>

          {/* Columna derecha: Formulario de contacto */}
          <div className="bg-rose-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">
              Envíanos un Mensaje
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Campo: Nombre */}
              <div>
                <label htmlFor="nombre" className="block text-sm font-semibold text-slate-700 mb-2">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors outline-none"
                  placeholder="Tu nombre"
                />
              </div>

              {/* Campo: Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors outline-none"
                  placeholder="tu@email.com"
                />
              </div>

              {/* Campo: Teléfono */}
              <div>
                <label htmlFor="telefono" className="block text-sm font-semibold text-slate-700 mb-2">
                  Teléfono (opcional)
                </label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors outline-none"
                  placeholder="+54 387 123-4567"
                />
              </div>

              {/* Campo: Mensaje */}
              <div>
                <label htmlFor="mensaje" className="block text-sm font-semibold text-slate-700 mb-2">
                  Mensaje *
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleInputChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors outline-none resize-none"
                  placeholder="¿En qué podemos ayudarte?"
                ></textarea>
              </div>

              {/* Botón de envío */}
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
              >
                <Send className="w-5 h-5" />
                <span>Enviar Mensaje</span>
              </button>

              {/* Nota de privacidad */}
              <p className="text-xs text-slate-500 text-center">
                Al enviar este formulario, aceptas nuestra política de privacidad. 
                Tus datos serán tratados de forma confidencial.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
