import React from 'react'
import ScrollVideoHeader from './components/ScrollVideoHeader'
import { motion } from 'framer-motion'
import { ChevronDown, Instagram, MapPin, Phone } from 'lucide-react'
import ProductCarousel from './components/ProductCarousel'

function App() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app-container">
      {/* Navigation */}
      <nav
        className={scrolled ? "glass-morphism" : ""}
        style={{
          position: 'fixed',
          top: 0,
          width: '100%',
          zIndex: 100,
          padding: scrolled ? '0.8rem 10%' : '1.5rem 10%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          transition: 'all 0.5s ease',
          background: scrolled ? 'rgba(10, 10, 10, 0.8)' : 'transparent',
          borderBottom: scrolled ? '1px solid rgba(212, 175, 55, 0.2)' : '1px solid transparent',
          backdropFilter: scrolled ? 'blur(15px)' : 'none'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', color: '#fff', letterSpacing: '-0.02em', fontStyle: 'italic', fontWeight: 'bold' }}>
            Clo<span style={{ color: 'var(--color-gold)' }}>fe</span>
          </div>
        </div>
        <div className="desktop-nav-links" style={{ display: 'flex', gap: '3rem', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.1em' }}>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>A Coleção</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Nossa História</a>
          <a href="#" className="luxury-text-gradient" style={{ textDecoration: 'none', fontWeight: 'bold' }}>Reservas VIP</a>
        </div>
      </nav>

      {/* Hero Section with Scroll Video Sequence */}
      <ScrollVideoHeader frameCount={300} heroImage="/assets/products/IMG_1850.jpg" />

      {/* Introduction Section */}
      <section style={{
        textAlign: 'center',
        background: 'linear-gradient(to bottom, transparent, var(--color-chocolate) 80%)',
        minHeight: 'auto',
        paddingTop: '30vh',
        paddingBottom: '3rem'
      }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div style={{ width: '1px', height: '80px', background: 'var(--color-gold)', margin: '0 auto 3rem auto', opacity: 0.5 }}></div>
          <h2 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-serif)' }}>Onde o Design<br />Encontra o Sabor</h2>
          <p style={{ maxWidth: '600px', margin: '0 auto', lineHeight: '1.8', fontSize: '1.1rem', opacity: 0.8, color: '#E6D2C1' }}>
            Para a Páscoa 2026, transcendemos os limites da confeitaria tradicional.
            Cada ovo é uma escultura efêmera, criada com blend exclusivo de cacau
            de origem única e detalhes em ouro comestível.
          </p>
          <div style={{ marginTop: '3rem', fontSize: '0.8rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--color-gold)', opacity: 0.6 }}>
            A Experiência Clofe
          </div>
        </motion.div>
      </section>

      {/* Product Showcase */}
      <section style={{ background: 'var(--color-chocolate)', padding: '0 0' }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          style={{ textAlign: 'center', marginBottom: '1rem', paddingTop: '8rem' }}
        >
          <span style={{ color: 'var(--color-gold)', letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: '0.8rem' }}>Mutações do Cacau</span>
          <h2 style={{ fontSize: '3rem', marginTop: '1rem', fontFamily: 'var(--font-serif)' }}>Sinfonia de Texturas</h2>
        </motion.div>

        <ProductCarousel />
      </section>

      {/* Footer / Contact */}
      <footer style={{ padding: '5rem 10%', borderTop: '1px solid rgba(255,255,255,0.1)', textAlign: 'center' }}>
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', fontFamily: 'var(--font-serif)' }}>Entre no Mundo <span style={{ color: 'var(--color-gold)' }}>Clofe</span></h2>
          <p style={{ opacity: 0.6 }}>Apenas sob reserva. Vagas limitadas.</p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Phone size={18} color="var(--color-gold)" /> <span>+55 11 96647-6749</span>
          </div>
          <a href="https://www.instagram.com/clofeconfeitaria/" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'inherit', textDecoration: 'none' }}>
            <Instagram size={18} color="var(--color-gold)" /> <span>@clofeconfeitaria</span>
          </a>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MapPin size={18} color="var(--color-gold)" /> <span>Jardins, SP</span>
          </div>
        </div>

        <p style={{ fontSize: '0.7rem', opacity: 0.3 }}>© 2026 Clofe. Todos os direitos reservados.</p>
      </footer>
    </div>
  )
}

export default App
