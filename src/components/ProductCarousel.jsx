import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination } from 'swiper/modules';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2 } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

const products = [
    {
        id: 1,
        name: 'Opaline Noir',
        shortDesc: 'Branco e ouro com respingos ônix.',
        fullDesc: 'Uma experiência intensa de sabor e arte. O Opaline Noir é uma escultura de cacau branco cremoso contrastando com delicados cristais de sal de Guérande. Decorado com técnicas exclusivas de respingos escuros, finalizado com flocos de ouro 24k comestíveis.',
        img: '/assets/products/IMG_1653.jpg',
        price: 680,
        weight: '800g'
    },
    {
        id: 2,
        name: "Amande Praliné",
        shortDesc: 'Cravejado com amêndoas torradas.',
        fullDesc: 'Revestido externamente com uma crosta crocante de amêndoas caramelizadas e praliné artesanal. O seu interior revela camadas de ganache de frutas vermelhas e chocolate ao leite europeu, trazendo uma textura indescritível a cada pedaço.',
        img: '/assets/products/IMG_1693.jpg',
        price: 750,
        weight: '900g'
    },
    {
        id: 3,
        name: 'Obsidian Magma',
        shortDesc: 'Cacau intenso marmorizado a ouro.',
        fullDesc: 'A representação visual do luxo. O Obsidian Magma usa um blend exclusivo de chocolates amargos 80% com notas de café. A sua superfície escura é elegantemente manchada simulando o magma, unindo design sofisticado com sabor profundo e intenso.',
        img: '/assets/products/IMG_1750.jpg',
        price: 820,
        weight: '850g'
    },
    {
        id: 4,
        name: 'Rocher Intense',
        shortDesc: 'Textura rústica e crocância extrema.',
        fullDesc: 'Feito para os amantes do clássico com um toque elevado. Esta obra é coberta por pedaços robustos de avelãs torradas e nibs de cacau, banhados em chocolate belga meio amargo. O interior esconde um recheio trufado e macio que derrete na boca.',
        img: '/assets/products/IMG_1883.jpg',
        price: 700,
        weight: '750g'
    },
    {
        id: 5,
        name: 'Solaris Vanilla',
        shortDesc: 'Caramelo e baunilha estelar.',
        fullDesc: 'Iluminando a coleção, o Solaris apresenta uma dança entre os tons dourados, amarelos e brancos. Criado com chocolate branco trufado e recheio fluido de caramelo salgado com fava de baunilha de Madagascar pura. Excepcionalmente macio e equilibrado.',
        img: '/assets/products/IMG_1911.jpg',
        price: 650,
        weight: '700g'
    },
    {
        id: 6,
        name: 'Amazonite Forest',
        shortDesc: 'Oásis orgânico e artístico.',
        fullDesc: 'Uma verdadeira joia botânica. Pintado artesanalmente com manteiga de cacau, este ovo verde vibrante com detalhes dourados em alto relevo exalta a alta chocolateria. É recheado com ganache de pistache tostado e um leve toque sedoso de limão siciliano.',
        img: '/assets/products/IMG_1966.jpg',
        price: 880,
        weight: '850g'
    }
];

const ProductCarousel = () => {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const addToCart = (product) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
            }
            return [...prev, { ...product, quantity: 1 }];
        });
        setSelectedProduct(null); // Close modal on add to cart
        setIsCartOpen(true); // Open cart automatically to show feedback
    };

    const updateQuantity = (id, delta) => {
        setCart(prev => prev.map(item => {
            if (item.id === id) {
                const newQ = item.quantity + delta;
                return newQ > 0 ? { ...item, quantity: newQ } : item;
            }
            return item;
        }));
    };

    const removeFromCart = (id) => {
        setCart(prev => prev.filter(item => item.id !== id));
    };

    const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

    const sendWhatsApp = () => {
        const phone = '5511966476749';
        let text = `Olá Concierge da Clofe! Desejo confirmar minha reserva para os seguintes itens da Coleção 2026:\n\n`;

        cart.forEach(item => {
            text += `- ${item.quantity}x *${item.name}* (${item.weight}) - R$ ${item.price * item.quantity}\n`;
        });

        text += `\n*Valor Total Estimado: R$ ${cartTotal}*\n\nAguardando instruções para pagamento.`;
        window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
    };

    return (
        <>
            <div style={{ padding: '2rem 0', width: '100%', position: 'relative' }}>
                <Swiper
                    effect={'coverflow'}
                    grabCursor={true}
                    centeredSlides={true}
                    slidesPerView={'auto'}
                    coverflowEffect={{
                        rotate: 20,
                        stretch: 0,
                        depth: 300,
                        modifier: 1,
                        slideShadows: true,
                    }}
                    pagination={true}
                    modules={[EffectCoverflow, Pagination]}
                    className="mySwiper"
                    style={{ width: '100%', paddingTop: '50px', paddingBottom: '70px' }}
                >
                    {products.map((product) => (
                        <SwiperSlide
                            key={product.id}
                            style={{ width: '350px', height: '520px' }}
                        >
                            <motion.div
                                whileHover={{ y: -10 }}
                                className="glass-morphism product-card"
                                style={{
                                    padding: '1rem',
                                    borderRadius: '1.5rem',
                                    textAlign: 'center',
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    cursor: 'pointer',
                                    background: 'rgba(20, 20, 20, 0.8)'
                                }}
                                onClick={() => setSelectedProduct(product)}
                            >
                                <div style={{
                                    flex: 1,
                                    width: '100%',
                                    overflow: 'hidden',
                                    borderRadius: '1rem',
                                    marginBottom: '1rem',
                                    position: 'relative'
                                }}>
                                    <img
                                        src={product.img}
                                        alt={product.name}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover'
                                        }}
                                    />
                                    <div style={{
                                        position: 'absolute',
                                        inset: 0,
                                        background: 'linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.9))'
                                    }} />
                                    <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.6)', padding: '5px 15px', borderRadius: '20px', fontSize: '0.8rem', color: 'var(--color-gold)', border: '1px solid rgba(212, 175, 55, 0.3)' }}>
                                        R$ {product.price}
                                    </div>
                                </div>
                                <div style={{ padding: '0 1rem 1rem 1rem' }}>
                                    <h3 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)', color: '#fff' }}>{product.name}</h3>
                                    <p style={{ opacity: 0.7, marginBottom: '1.5rem', fontSize: '0.9rem', color: '#E6D2C1' }}>{product.shortDesc}</p>
                                    <button className="gold-border luxury-button" style={{
                                        background: 'transparent',
                                        color: 'var(--color-gold)',
                                        padding: '0.6rem 1.5rem',
                                        cursor: 'pointer',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.15em',
                                        fontSize: '0.7rem',
                                        fontWeight: 'bold',
                                        border: '1px solid var(--color-gold)',
                                        borderRadius: '2rem',
                                        transition: 'all 0.3s ease'
                                    }}>
                                        Ver Detalhes
                                    </button>
                                </div>
                            </motion.div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* Floating Cart Button */}
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: totalItems > 0 ? 1 : 0 }}
                style={{
                    position: 'fixed',
                    bottom: '30px',
                    right: '30px',
                    zIndex: 9000,
                }}
            >
                <button
                    onClick={() => setIsCartOpen(true)}
                    style={{
                        background: 'var(--color-gold)',
                        color: 'black',
                        width: '70px',
                        height: '70px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: 'none',
                        cursor: 'pointer',
                        boxShadow: '0 10px 30px rgba(212, 175, 55, 0.4)',
                        position: 'relative'
                    }}
                >
                    <ShoppingBag size={28} />
                    {totalItems > 0 && (
                        <div style={{
                            position: 'absolute',
                            top: '0',
                            right: '0',
                            background: '#ff3333',
                            color: 'white',
                            borderRadius: '50%',
                            width: '24px',
                            height: '24px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.8rem',
                            fontWeight: 'bold',
                            border: '2px solid black'
                        }}>
                            {totalItems}
                        </div>
                    )}
                </button>
            </motion.div>

            {/* Cart Sidebar */}
            <AnimatePresence>
                {isCartOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsCartOpen(false)}
                            style={{
                                position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 9998, backdropFilter: 'blur(5px)'
                            }}
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'tween', duration: 0.3 }}
                            style={{
                                position: 'fixed',
                                top: 0,
                                right: 0,
                                bottom: 0,
                                width: '100%',
                                maxWidth: '450px',
                                background: '#111',
                                borderLeft: '1px solid rgba(212, 175, 55, 0.3)',
                                zIndex: 9999,
                                display: 'flex',
                                flexDirection: 'column',
                                padding: '2rem'
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                                <h3 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', color: 'var(--color-gold)' }}>Sua Reserva</h3>
                                <button onClick={() => setIsCartOpen(false)} style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }}>
                                    <X size={28} />
                                </button>
                            </div>

                            <div style={{ flex: 1, overflowY: 'auto', paddingRight: '1rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                {cart.length === 0 ? (
                                    <p style={{ opacity: 0.5, textAlign: 'center', marginTop: '3rem' }}>Sua lista de reserva está vazia.</p>
                                ) : (
                                    cart.map(item => (
                                        <div key={item.id} style={{ display: 'flex', gap: '1rem', background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '1rem' }}>
                                            <img src={item.img} alt={item.name} style={{ width: '80px', height: '100px', objectFit: 'cover', borderRadius: '0.5rem' }} />
                                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                                <div>
                                                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>{item.name}</h4>
                                                    <span style={{ color: 'var(--color-gold)', fontSize: '0.9rem' }}>R$ {item.price}</span>
                                                </div>
                                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.1)', padding: '4px 8px', borderRadius: '20px' }}>
                                                        <button onClick={() => updateQuantity(item.id, -1)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}><Minus size={14} /></button>
                                                        <span style={{ fontSize: '0.9rem' }}>{item.quantity}</span>
                                                        <button onClick={() => updateQuantity(item.id, 1)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}><Plus size={14} /></button>
                                                    </div>
                                                    <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: '#ff4444', cursor: 'pointer' }}><Trash2 size={18} /></button>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>

                            {cart.length > 0 && (
                                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem', marginTop: '1rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontSize: '1.2rem' }}>
                                        <span>Total Estimado:</span>
                                        <span style={{ color: 'var(--color-gold)', fontWeight: 'bold' }}>R$ {cartTotal}</span>
                                    </div>
                                    <button
                                        onClick={sendWhatsApp}
                                        className="luxury-button"
                                        style={{
                                            width: '100%',
                                            background: 'var(--color-gold)',
                                            color: '#000',
                                            border: 'none',
                                            padding: '1.2rem',
                                            fontSize: '1rem',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.15em',
                                            fontWeight: 'bold',
                                            cursor: 'pointer',
                                            borderRadius: '0.5rem'
                                        }}
                                    >
                                        Finalizar Reserva no WhatsApp
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Modal / Detailed View Overlay */}
            <AnimatePresence>
                {selectedProduct && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed',
                            inset: 0,
                            background: 'rgba(0, 0, 0, 0.9)',
                            backdropFilter: 'blur(10px)',
                            zIndex: 9999,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '2rem'
                        }}
                        onClick={() => setSelectedProduct(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 50, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.9, y: 50, opacity: 0 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            className="glass-morphism modal-container"
                            style={{
                                width: '100%',
                                maxWidth: '1000px',
                                maxHeight: '90vh',
                                display: 'grid',
                                gridTemplateColumns: '1fr 1fr',
                                gap: '3rem',
                                borderRadius: '2rem',
                                padding: '3rem',
                                position: 'relative',
                                overflow: 'hidden',
                                background: '#0d0d0d'
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setSelectedProduct(null)}
                                style={{
                                    position: 'absolute',
                                    top: '1.5rem',
                                    right: '1.5rem',
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--color-gold)',
                                    cursor: 'pointer',
                                    zIndex: 10
                                }}
                            >
                                <X size={32} />
                            </button>

                            {/* Left Side: Large Image */}
                            <div className="modal-image-container" style={{ borderRadius: '1.5rem', overflow: 'hidden', height: '600px', background: '#000' }}>
                                <img
                                    src={selectedProduct.img}
                                    alt={selectedProduct.name}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>

                            {/* Right Side: Details */}
                            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <motion.span
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 }}
                                    style={{ color: 'var(--color-gold)', letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: '0.8rem', marginBottom: '1rem' }}
                                >
                                    Coleção Única
                                </motion.span>

                                <motion.h2
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="modal-title"
                                    style={{ fontSize: '4rem', fontFamily: 'var(--font-serif)', marginBottom: '1.5rem', lineHeight: 1.1 }}
                                >
                                    {selectedProduct.name}
                                </motion.h2>

                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.4 }}
                                    style={{ fontSize: '1rem', lineHeight: '1.6', opacity: 0.8, marginBottom: '2rem', color: '#E6D2C1' }}
                                >
                                    {selectedProduct.fullDesc}
                                </motion.p>

                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                    style={{ display: 'flex', gap: '2rem', marginBottom: '2.5rem', borderTop: '1px solid rgba(212, 175, 55, 0.2)', borderBottom: '1px solid rgba(212, 175, 55, 0.2)', padding: '1.5rem 0' }}
                                >
                                    <div>
                                        <span style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', opacity: 0.5, marginBottom: '0.5rem' }}>Peso Estimado</span>
                                        <span style={{ fontSize: '1.2rem', color: 'var(--color-gold)' }}>{selectedProduct.weight}</span>
                                    </div>
                                    <div style={{ width: '1px', background: 'rgba(212, 175, 55, 0.2)' }}></div>
                                    <div>
                                        <span style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', opacity: 0.5, marginBottom: '0.5rem' }}>Valor Unitário</span>
                                        <span style={{ fontSize: '1.2rem', color: 'var(--color-gold)' }}>R$ {selectedProduct.price}</span>
                                    </div>
                                </motion.div>

                                <motion.button
                                    onClick={() => addToCart(selectedProduct)}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6 }}
                                    className="luxury-button"
                                    style={{
                                        background: 'transparent',
                                        color: 'var(--color-gold)',
                                        border: '1px solid var(--color-gold)',
                                        padding: '1.2rem',
                                        fontSize: '1rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.15em',
                                        fontWeight: 'bold',
                                        cursor: 'pointer',
                                        borderRadius: '0.5rem',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    Adicionar à Reserva (Carrinho)
                                </motion.button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default ProductCarousel;
