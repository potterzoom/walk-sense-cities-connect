
import { Heart, MapPin, Github, Mail, Users, Zap } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <MapPin className="w-6 h-6 text-emerald-400" />
              <h3 className="text-xl font-bold">GeoEcuador</h3>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Sistema geoespacial avanzado para navegación urbana inteligente y accesible en Ecuador.
            </p>
            <div className="flex items-center space-x-1 text-sm">
              <span>Hecho con</span>
              <Heart className="w-4 h-4 text-red-400 fill-current" />
              <span>para Ecuador</span>
              <span className="text-lg">🇪🇨</span>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <h4 className="font-semibold text-emerald-400 flex items-center">
              <Zap className="w-4 h-4 mr-2" />
              Características
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>• Rutas inteligentes con IA</li>
              <li>• Navegación accesible</li>
              <li>• Sensores IoT en tiempo real</li>
              <li>• Integración transporte público</li>
              <li>• Análisis predictivo</li>
            </ul>
          </div>

          {/* Cities */}
          <div className="space-y-4">
            <h4 className="font-semibold text-emerald-400 flex items-center">
              <MapPin className="w-4 h-4 mr-2" />
              Ciudades
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>🏙️ Quito - Altitud 2,850m</li>
              <li>🌊 Guayaquil - Puerto principal</li>
              <li>🏛️ Cuenca - Patrimonio UNESCO</li>
              <li>🌆 Ambato - Ciudad de flores</li>
              <li>⚡ Más ciudades pronto...</li>
            </ul>
          </div>

          {/* Contact & Tech */}
          <div className="space-y-4">
            <h4 className="font-semibold text-emerald-400 flex items-center">
              <Users className="w-4 h-4 mr-2" />
              Comunidad
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-center space-x-2">
                <Github className="w-4 h-4" />
                <span>Open Source</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>Colaboraciones bienvenidas</span>
              </li>
            </ul>
            
            <div className="pt-4 border-t border-slate-700">
              <h5 className="font-medium text-emerald-400 mb-2">Tecnologías</h5>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-slate-700 rounded text-xs">React</span>
                <span className="px-2 py-1 bg-slate-700 rounded text-xs">TypeScript</span>
                <span className="px-2 py-1 bg-slate-700 rounded text-xs">Supabase</span>
                <span className="px-2 py-1 bg-slate-700 rounded text-xs">AI/ML</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8 border-t border-slate-700">
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-400">4+</div>
            <div className="text-xs text-slate-400">Ciudades</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-400">100+</div>
            <div className="text-xs text-slate-400">Sensores IoT</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-400">24/7</div>
            <div className="text-xs text-slate-400">Monitoreo</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-400">∞</div>
            <div className="text-xs text-slate-400">Posibilidades</div>
          </div>
        </div>

        {/* Process Steps */}
        <div className="py-8 border-t border-slate-700">
          <h4 className="font-semibold text-emerald-400 mb-6 text-center">
            Proceso de Navegación Inteligente
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="text-center p-4 bg-slate-800/50 rounded-lg">
              <div className="w-8 h-8 bg-emerald-400 text-slate-900 rounded-full flex items-center justify-center font-bold mx-auto mb-2">
                1
              </div>
              <div className="text-sm font-medium">Ubicación</div>
              <div className="text-xs text-slate-400 mt-1">GPS preciso</div>
            </div>
            <div className="text-center p-4 bg-slate-800/50 rounded-lg">
              <div className="w-8 h-8 bg-emerald-400 text-slate-900 rounded-full flex items-center justify-center font-bold mx-auto mb-2">
                2
              </div>
              <div className="text-sm font-medium">Análisis</div>
              <div className="text-xs text-slate-400 mt-1">IA + Sensores</div>
            </div>
            <div className="text-center p-4 bg-slate-800/50 rounded-lg">
              <div className="w-8 h-8 bg-emerald-400 text-slate-900 rounded-full flex items-center justify-center font-bold mx-auto mb-2">
                3
              </div>
              <div className="text-sm font-medium">Optimización</div>
              <div className="text-xs text-slate-400 mt-1">Rutas inteligentes</div>
            </div>
            <div className="text-center p-4 bg-slate-800/50 rounded-lg">
              <div className="w-8 h-8 bg-emerald-400 text-slate-900 rounded-full flex items-center justify-center font-bold mx-auto mb-2">
                4
              </div>
              <div className="text-sm font-medium">Navegación</div>
              <div className="text-xs text-slate-400 mt-1">Guía paso a paso</div>
            </div>
            <div className="text-center p-4 bg-slate-800/50 rounded-lg">
              <div className="w-8 h-8 bg-emerald-400 text-slate-900 rounded-full flex items-center justify-center font-bold mx-auto mb-2">
                5
              </div>
              <div className="text-sm font-medium">Aprendizaje</div>
              <div className="text-xs text-slate-400 mt-1">Mejora continua</div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-700 flex flex-col md:flex-row justify-between items-center text-sm text-slate-400">
          <div className="mb-4 md:mb-0">
            © {new Date().getFullYear()} GeoEcuador. Sistema Geoespacial Avanzado.
          </div>
          <div className="flex items-center space-x-6">
            <span>MIT License</span>
            <span>•</span>
            <span>Open Source</span>
            <span>•</span>
            <span>Desarrollado con React + Supabase</span>
          </div>
        </div>

        {/* Final Ecuador Flag */}
        <div className="text-center pt-6 border-t border-slate-700 mt-6">
          <div className="text-2xl mb-2">🇪🇨</div>
          <p className="text-slate-400 text-sm">
            <strong>Para Ecuador, por Ecuador</strong> - Navegación urbana del futuro
          </p>
        </div>
      </div>
    </footer>
  );
};
