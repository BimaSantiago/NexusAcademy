import Header from './layout/Header'
import Footer from './layout/Footer'
import Inicio from './features/inicio/Inicio'
import Metricas from './features/metricas/Metricas'
import Servicios from './features/servicios/Servicios'
import Areas from './features/areas/Areas'
import Galeria from './features/galeria/Galeria'
import Testimonios from './features/testimonios/Testimonios'
import Clientes from './features/clientes/Clientes'
import SobreNosotros from './features/sobre-nosotros/SobreNosotros'
import MisionVision from './features/mision-vision/MisionVision'
import Proceso from './features/proceso/Proceso'
import Faq from './features/faq/Faq'
import Contacto from './features/contacto/Contacto'
import RedesSociales from './features/redes-sociales/RedesSociales'
import AvisoPrivacidad from './features/aviso-privacidad/AvisoPrivacidad'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Inicio />
        <Metricas />
        <Servicios />
        <Areas />
        <Galeria />
        <Testimonios />
        <Clientes />
        <SobreNosotros />
        <MisionVision />
        <Proceso />
        <Faq />
        <Contacto />
        <RedesSociales />
        <AvisoPrivacidad />
      </main>
      <Footer />
    </>
  )
}
