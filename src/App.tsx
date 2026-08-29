import { useEffect, useRef, useState, type FormEvent, type TouchEvent } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Check,
  CircleUserRound,
  Clock3,
  Facebook,
  Hammer,
  Instagram,
  LampDesk,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Quote,
  Send,
  ShieldCheck,
  Sofa,
  Sparkles,
  Star,
  Table2,
  ThumbsUp,
  Truck,
  X,
} from 'lucide-react';

const fatherImage = '/images/hero/image.png';
const sonImage = '/images/hero/image copy.png';

const photos = {
  showroom:
    'https://images.pexels.com/photos/7535062/pexels-photo-7535062.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  sofa:
    'https://images.pexels.com/photos/6758238/pexels-photo-6758238.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  living:
    'https://images.pexels.com/photos/276528/pexels-photo-276528.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  bedroom:
    'https://images.pexels.com/photos/7535060/pexels-photo-7535060.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  home:
    'https://images.pexels.com/photos/6394529/pexels-photo-6394529.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  lounge:
    'https://images.pexels.com/photos/7195556/pexels-photo-7195556.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  office:
    'https://images.pexels.com/photos/7195576/pexels-photo-7195576.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

type Icon = typeof Sofa;
type Product = { name: string; price: string; description: string; image: string; icon: Icon };

type Slide = { eyebrow: string; title: string; text: string; image: string; position: string; tone: 'dark' | 'light'; button: string };

const slides: Slide[] = [
  { eyebrow: 'The beginning of a trusted name', title: 'Where Our Journey Began', text: 'A journey built with dedication, quality and trust.', image: fatherImage, position: 'center', tone: 'dark', button: 'Discover Our Story' },
  { eyebrow: 'A family tradition, carried forward', title: 'Continuing the Legacy', text: 'Carrying forward the values of quality, trust and customer satisfaction.', image: sonImage, position: 'center', tone: 'light', button: 'About Our Journey' },
  { eyebrow: 'Comfort made for everyday living', title: 'Quality Furniture for Every Home', text: 'Comfort, quality and trust for your home.', image: photos.showroom, position: 'center', tone: 'dark', button: 'Explore Products' },
];

const products: Product[] = [
  { name: 'Sofa Sets', price: '₹20,000', description: 'Comfortable seating made for family evenings and everyday living.', image: photos.sofa, icon: Sofa },
  { name: 'Beds', price: '₹25,000', description: 'Restful designs with dependable construction for better nights.', image: photos.bedroom, icon: BedDouble },
  { name: 'Dining Sets', price: '₹22,000', description: 'Bring everyone together around a table built to last.', image: photos.home, icon: Table2 },
  { name: 'Wardrobes', price: '₹20,000', description: 'Thoughtful storage that keeps your bedroom calm and organised.', image: photos.showroom, icon: LampDesk },
  { name: 'TV Units', price: '₹15,000', description: 'Clean, practical designs that complete your living room.', image: photos.living, icon: Sparkles },
  { name: 'Office Furniture', price: '₹18,000', description: 'Comfortable, reliable pieces for focused work at home or office.', image: photos.office, icon: Hammer },
];

const offers = [
  { title: 'Living Room Special', description: 'Special pricing on selected sofa sets.', price: '₹20,000', image: photos.sofa },
  { title: 'Complete Bedroom Offer', description: 'Save more on selected complete bedroom furniture.', price: '₹25,000', image: photos.bedroom },
  { title: 'Dining Collection Offer', description: 'Special offers on selected dining sets.', price: '₹22,000', image: photos.home },
  { title: 'Festival Offers', description: 'Limited-time offers on selected furniture.', price: '₹30,000', image: photos.showroom },
];

const testimonials = [
  { name: 'Karthik', place: 'Cuddalore', text: 'Good quality furniture and very friendly service. We were happy with the overall experience.' },
  { name: 'Priya', place: 'Bhuvanagiri', text: 'The team helped us choose a sofa that suits our home perfectly. Everything felt honest and easy.' },
  { name: 'Arun', place: 'Chidambaram', text: 'Beautiful finish, practical pricing and dependable delivery. We will surely visit again.' },
  { name: 'Divya', place: 'Cuddalore', text: 'A warm family business with a great collection. Our new dining set looks lovely at home.' },
];

const gallery = [
  { image: photos.living, label: 'Living room comfort' },
  { image: photos.bedroom, label: 'Bedroom furniture' },
  { image: photos.home, label: 'Dining together' },
  { image: photos.sofa, label: 'Sofa arrangements' },
  { image: photos.showroom, label: 'Our showroom' },
  { image: photos.office, label: 'Office furniture' },
];

const values = ['Quality Products', 'Trusted Service', 'Reasonable Pricing', 'Customer Satisfaction', 'Family Values'];

function Logo({ inverse = false }: { inverse?: boolean }) {
  return <a className={`brand ${inverse ? 'brand-inverse' : ''}`} href="#home" aria-label="Star Furniture home"><span className="brand-star"><Star size={22} fill="currentColor" /></span><span><strong>star</strong><b>furniture</b><small>COMFORT · QUALITY · TRUST</small></span></a>;
}

function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [slide, setSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [testimonial, setTestimonial] = useState(0);
  const [formSent, setFormSent] = useState(false);
  const touchStart = useRef<number | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setProgress((current) => Math.min(current + 4, 100)), 55);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timer = window.setTimeout(() => setLoading(false), 600);
      return () => window.clearTimeout(timer);
    }
  }, [progress]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((item) => reveal.observe(item));
    return () => reveal.disconnect();
  }, [loading]);

  useEffect(() => {
    if (loading) return;
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [loading]);

  useEffect(() => {
    const timer = window.setInterval(() => setTestimonial((current) => (current + 1) % testimonials.length), 7000);
    return () => window.clearInterval(timer);
  }, []);

  const changeSlide = (direction: number) => setSlide((current) => (current + direction + slides.length) % slides.length);
  const onHeroTouchStart = (event: TouchEvent<HTMLDivElement>) => { touchStart.current = event.touches[0].clientX; };
  const onHeroTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStart.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > 45) changeSlide(distance > 0 ? -1 : 1);
    touchStart.current = null;
  };
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setFormSent(true); event.currentTarget.reset(); };

  if (loading) return <LoadingScreen progress={progress} />;

  return <div className="site-shell">
    <header className={`site-header ${scrolled ? 'header-scrolled' : ''}`}>
      <div className="container header-inner"><Logo /><nav className={menuOpen ? 'nav-open' : ''}>
        {['Home', 'About Us', 'Products', 'Offers', 'Contact Us'].map((item) => <a key={item} href={`#${item === 'Home' ? 'home' : item.toLowerCase().replace(' ', '-')}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
        <div className="mobile-actions"><a className="button button-blue" href="tel:+91XXXXXXXXXX"><Phone size={16} /> Call Now</a><a className="button button-green" href="https://wa.me/91XXXXXXXXXX"><MessageCircle size={16} /> WhatsApp</a></div>
      </nav><div className="header-actions"><a className="button button-blue button-small" href="tel:+91XXXXXXXXXX"><Phone size={16} /> Call Now</a><a className="button button-green button-small" href="https://wa.me/91XXXXXXXXXX"><MessageCircle size={16} /> WhatsApp</a></div><button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div>
    </header>

    <main>
      <section id="home" className="hero" onTouchStart={onHeroTouchStart} onTouchEnd={onHeroTouchEnd}>
        <div className="hero-slides">{slides.map((item, index) => <article className={`hero-slide ${index === slide ? 'active' : ''} ${item.tone}`} key={item.title} style={{ backgroundImage: `url("${item.image}"), url("${photos.showroom}")`, backgroundPosition: item.position }}><div className="hero-overlay" /><div className="container hero-content"><p className="eyebrow">{item.eyebrow}</p><h1>{item.title}</h1><p className="hero-text">{item.text}</p><div className="tagline"><span /> Timeless Beauty, Unmatched Durability</div><div className="hero-buttons"><a className="button button-green" href={index === 2 ? '#products' : '#story'}>{item.button} <ArrowUpRight size={17} /></a>{index === 2 && <a className="button button-outline-light" href="#contact">Contact Us</a>}</div></div></article>)}</div>
        <div className="container hero-controls"><button className="round-button" onClick={() => changeSlide(-1)} aria-label="Previous slide"><ArrowLeft /></button><div className="slide-dots">{slides.map((item, index) => <button key={item.title} className={index === slide ? 'active' : ''} onClick={() => setSlide(index)} aria-label={`Go to slide ${index + 1}`} />)}</div><button className="round-button" onClick={() => changeSlide(1)} aria-label="Next slide"><ArrowRight /></button><div className="hero-scroll"><span>Scroll to explore</span><ArrowDown size={16} /></div></div>
      </section>

      <section className="trust-strip"><div className="container trust-grid"><div><ShieldCheck /><span><strong>Quality assured</strong><small>Furniture selected with care</small></span></div><div><Truck /><span><strong>Reliable service</strong><small>From showroom to your home</small></span></div><div><ThumbsUp /><span><strong>Family values</strong><small>Built on trust since day one</small></span></div><div><Clock3 /><span><strong>Open every day</strong><small>10:00 AM – 8:00 PM</small></span></div></div></section>

      <section id="about-us" className="section about-section"><div className="container about-grid"><div className="image-frame reveal reveal-left"><img src={photos.showroom} alt="Star Furniture showroom interior" /><div className="image-note"><span>15+</span><small>years of serving<br />Tamil Nadu homes</small></div></div><div className="section-copy reveal"><p className="eyebrow eyebrow-blue">About Star Furniture</p><h2>Built on quality.<br /><em>Rooted in trust.</em></h2><p>Star Furniture is a family-oriented furniture business focused on providing quality furniture, comfortable designs and reliable service for every home.</p><p>From the first conversation to the day your furniture reaches home, we believe in keeping things simple, honest and helpful.</p><div className="value-list">{values.map((value) => <span key={value}><Check size={16} /> {value}</span>)}</div><a className="text-link" href="#story">Learn about our story <ArrowRight size={17} /></a></div></div></section>

      <section className="numbers-section"><div className="container"><div className="section-heading centered reveal"><p className="eyebrow eyebrow-green">A growing family of happy homes</p><h2>Experience you can <em>count on</em></h2></div><div className="numbers-grid">{[['15+', 'Years of Experience', Hammer], ['5000+', 'Happy Customers', CircleUserRound], ['1000+', 'Furniture Designs', Sofa], ['100%', 'Quality Assured', ShieldCheck]].map(([number, label, IconComponent]) => <div className="number-card reveal" key={label as string}><IconComponent /><strong>{number as string}</strong><span>{label as string}</span></div>)}</div></div></section>

      <section id="story" className="section story-section"><div className="container"><div className="story-heading reveal"><p className="eyebrow eyebrow-blue">Our family story</p><h2>From one generation<br /><em>to the next.</em></h2><p>What began with a vision continues today with the same care, craftsmanship and commitment to every customer.</p></div><div className="story-layout"><div className="family-photos reveal reveal-left"><div className="family-photo father"><img src={fatherImage} alt="The founder of Star Furniture" onError={(event) => { event.currentTarget.src = photos.showroom; }} /><span>Where it began</span></div><div className="family-photo son"><img src={sonImage} alt="The next generation of Star Furniture" onError={(event) => { event.currentTarget.src = photos.showroom; }} /><span>Carrying it forward</span></div></div><div className="timeline reveal">{['Started with a Vision', 'Built with Hard Work', 'Growing Through Trust', 'Continuing the Legacy'].map((item, index) => <div className="timeline-item" key={item}><span className={index % 2 ? 'green' : ''}>{String(index + 1).padStart(2, '0')}</span><div><h3>{item}</h3><p>{index === 0 ? 'A simple dream to bring dependable furniture closer to local families.' : index === 1 ? 'Every customer and every piece helped shape our name.' : index === 2 ? 'Strong relationships continue to be the heart of our work.' : 'A new generation, guided by the same timeless values.'}</p></div></div>)}</div></div></div></section>

      <section id="products" className="section products-section"><div className="container"><div className="section-heading reveal"><div><p className="eyebrow eyebrow-green">Made for your home</p><h2>Our <em>products</em></h2></div><p>Explore practical, comfortable furniture for every room, every routine and every kind of home.</p></div><div className="product-grid">{products.map((item) => { const ProductIcon = item.icon; return <article className="product-card reveal" key={item.name}><div className="product-image"><img src={item.image} alt={`${item.name} furniture`} loading="lazy" /><span className="product-icon"><ProductIcon size={20} /></span></div><div className="product-body"><div><h3>{item.name}</h3><strong>Starting From {item.price}</strong></div><p>{item.description}</p><button className="text-link" onClick={() => setProduct(item)}>View More <ArrowUpRight size={16} /></button></div></article>; })}</div></div></section>

      <section id="offers" className="section offers-section"><div className="container"><div className="section-heading centered reveal"><p className="eyebrow eyebrow-blue">Good furniture, fair prices</p><h2>Special <em>offers</em></h2><p>Ask our team about current availability and simple, honest offers for your home.</p></div><div className="offers-grid">{offers.map((offer) => <article className="offer-card reveal" key={offer.title}><img src={offer.image} alt={offer.title} loading="lazy" /><div className="offer-shade" /><span className="offer-badge">Selected offer</span><div className="offer-content"><h3>{offer.title}</h3><p>{offer.description}</p><strong>Starting From {offer.price}</strong></div></article>)}</div><div className="center-action reveal"><a className="button button-blue" href="#contact">View All Offers <ArrowRight size={17} /></a></div></div></section>

      <section className="section why-section"><div className="container"><div className="section-heading reveal"><div><p className="eyebrow eyebrow-green">The Star difference</p><h2>Why choose <em>us?</em></h2></div><p>Friendly guidance, dependable quality and furniture chosen with the way you live in mind.</p></div><div className="why-grid">{[['Quality Furniture', 'Best quality materials and carefully selected furniture.', ShieldCheck], ['Trusted Service', 'Honest and reliable service for every customer.', ThumbsUp], ['Reasonable Prices', 'Good quality furniture at practical prices.', Sparkles], ['Customer Satisfaction', 'Your satisfaction is our priority.', CircleUserRound], ['Family Values', 'Built on trust, commitment and relationships.', Star]].map(([title, text, IconComponent]) => <div className="why-card reveal" key={title as string}><IconComponent /><h3>{title as string}</h3><p>{text as string}</p><ArrowUpRight className="why-arrow" size={18} /></div>)}</div></div></section>

      <section className="section gallery-section"><div className="container"><div className="section-heading centered reveal"><p className="eyebrow eyebrow-blue">Take a look around</p><h2>Our <em>gallery</em></h2></div><div className="gallery-grid">{gallery.map((item, index) => <button className={`gallery-item gallery-${index + 1} reveal`} key={item.label} onClick={() => setLightbox(index)}><img src={item.image} alt={item.label} loading="lazy" /><span>{item.label}<ArrowUpRight size={17} /></span></button>)}</div></div></section>

      <section className="section testimonials-section"><div className="container testimonial-layout"><div className="section-copy reveal"><p className="eyebrow eyebrow-green">Words from our customers</p><h2>Homes that feel<br /><em>just right.</em></h2><p>We are grateful to every family that has trusted Star Furniture with their spaces.</p><div className="quote-mark"><Quote size={35} /></div></div><div className="testimonial-slider reveal"><div className="testimonial-card"><div className="stars">{[1, 2, 3, 4, 5].map((item) => <Star key={item} size={17} fill="currentColor" />)}</div><blockquote>“{testimonials[testimonial].text}”</blockquote><div className="customer"><span>{testimonials[testimonial].name.charAt(0)}</span><div><strong>{testimonials[testimonial].name}</strong><small>{testimonials[testimonial].place}</small></div></div></div><div className="testimonial-controls"><button className="round-button" onClick={() => setTestimonial((testimonial - 1 + testimonials.length) % testimonials.length)} aria-label="Previous testimonial"><ArrowLeft /></button><div className="slide-dots">{testimonials.map((item, index) => <button key={item.name} className={testimonial === index ? 'active' : ''} onClick={() => setTestimonial(index)} aria-label={`Show ${item.name}'s testimonial`} />)}</div><button className="round-button" onClick={() => setTestimonial((testimonial + 1) % testimonials.length)} aria-label="Next testimonial"><ArrowRight /></button></div></div></div></section>

      <section id="contact" className="section contact-section"><div className="container contact-grid"><div className="contact-intro reveal"><p className="eyebrow eyebrow-blue">Come visit us</p><h2>Let’s find the right furniture for <em>your home.</em></h2><p>Visit our showroom in Bhuvanagiri or talk to our team for friendly advice on your next piece.</p><div className="contact-details"><div><MapPin /><span><strong>Visit Us</strong><small>Mohammadyar Street,<br />48/28 Cuddalore Main Road,<br />Bhuvanagiri, Tamil Nadu – 608601, India.</small></span></div><div><Phone /><span><strong>Get In Touch</strong><small>+91 XXXXX XXXXX<br />info@starfurniture.in</small></span></div><div><Clock3 /><span><strong>Business Hours</strong><small>Monday – Sunday<br />10:00 AM – 8:00 PM</small></span></div></div><div className="contact-buttons"><a className="button button-blue" href="tel:+91XXXXXXXXXX"><Phone size={16} /> Call Now</a><a className="button button-green" href="https://wa.me/91XXXXXXXXXX"><MessageCircle size={16} /> WhatsApp Us</a></div></div><div className="contact-form-wrap reveal"><div className="map-card"><div className="map-lines" /><MapPin size={34} /><div><strong>Visit Star Furniture</strong><span>Bhuvanagiri, Tamil Nadu</span></div><a href="https://www.google.com/maps/search/?api=1&query=Bhuvanagiri%20Tamil%20Nadu" target="_blank" rel="noreferrer">Get Directions <ArrowUpRight size={15} /></a></div><form className="contact-form" onSubmit={handleSubmit}><h3>Send us a message</h3><p>Have a question? We would be happy to help.</p>{formSent ? <div className="success-message"><Check /><strong>Thank you for reaching out.</strong><span>Our team will get back to you soon.</span><button className="text-link" type="button" onClick={() => setFormSent(false)}>Send another message <ArrowRight size={16} /></button></div> : <><label>Your Name<input name="name" placeholder="Enter your name" required /></label><label>Your Phone<input name="phone" placeholder="Enter your phone number" required /></label><label>Your Message<textarea name="message" placeholder="How can we help you?" rows={3} required /></label><button className="button button-blue" type="submit">Send Message <Send size={16} /></button></>}</form></div></div></section>

      <section className="final-cta"><div className="cta-image" /><div className="container cta-content reveal"><p className="eyebrow eyebrow-green">Your home, your comfort</p><h2>Find the right furniture<br />for <em>your home.</em></h2><p>Visit Star Furniture and explore furniture designed for comfort, quality and everyday living.</p><div className="tagline"><span /> Timeless Beauty, Unmatched Durability</div><div className="hero-buttons"><a className="button button-green" href="tel:+91XXXXXXXXXX"><Phone size={16} /> Call Now</a><a className="button button-outline-light" href="https://wa.me/91XXXXXXXXXX"><MessageCircle size={16} /> WhatsApp Us</a></div></div></section>
    </main>

    <footer className="site-footer"><div className="container footer-grid"><div className="footer-brand"><Logo inverse /><p>Timeless Beauty, Unmatched Durability</p><div className="socials"><a href="#contact" aria-label="Facebook"><Facebook size={17} /></a><a href="#contact" aria-label="Instagram"><Instagram size={17} /></a><a href="https://wa.me/91XXXXXXXXXX" aria-label="WhatsApp"><MessageCircle size={17} /></a></div></div><div><h3>Quick Links</h3><a href="#home">Home</a><a href="#about-us">About Us</a><a href="#products">Products</a><a href="#offers">Offers</a><a href="#contact">Contact Us</a></div><div><h3>Our Products</h3>{products.map((item) => <a key={item.name} href="#products">{item.name}</a>)}</div><div><h3>Contact Info</h3><p>+91 XXXXX XXXXX</p><p>info@starfurniture.in</p><p>Mohammadyar Street<br />48/28 Cuddalore Main Road<br />Bhuvanagiri<br />Tamil Nadu – 608601</p></div></div><div className="container footer-bottom"><span>© 2026 Star Furniture. All Rights Reserved.</span><span>Made for homes in Tamil Nadu</span></div></footer>

    {product && <div className="modal-backdrop" onClick={() => setProduct(null)}><div className="product-modal" onClick={(event) => event.stopPropagation()}><button className="close-button" onClick={() => setProduct(null)} aria-label="Close"><X /></button><img src={product.image} alt={product.name} /><div className="modal-copy"><p className="eyebrow eyebrow-green">Star Furniture collection</p><h2>{product.name}</h2><strong>Starting From {product.price}</strong><p>{product.description} Visit our showroom to explore available colours, sizes and finishes.</p><a className="button button-blue" href="#contact" onClick={() => setProduct(null)}>Ask About This <ArrowRight size={16} /></a></div></div></div>}
    {lightbox !== null && <div className="lightbox" onClick={() => setLightbox(null)}><button className="close-button" onClick={() => setLightbox(null)} aria-label="Close gallery"><X /></button><img src={gallery[lightbox].image} alt={gallery[lightbox].label} onClick={(event) => event.stopPropagation()} /><div className="lightbox-caption">{gallery[lightbox].label}</div></div>}
  </div>;
}

function LoadingScreen({ progress }: { progress: number }) {
  const messages = progress > 85 ? 'Welcome to Star Furniture' : progress > 55 ? 'Loading Our Collection...' : progress > 25 ? 'Preparing Your Experience...' : 'Loading Experience...';
  return <div className="loading-screen"><div className="loader-particles"><i /><i /><i /><i /><i /></div><div className="loader-center"><div className="loader-rings"><div className="loader-logo"><Star size={46} fill="currentColor" /><span>star</span><b>furniture</b></div></div><p className="loader-name">STAR FURNITURE</p><p className="loader-tagline">Timeless Beauty, Unmatched Durability</p><div className="progress-wrap"><div className="progress-track"><span style={{ width: `${progress}%` }} /></div><strong>{progress}%</strong></div><p className="loader-message">{messages}</p><div className="loader-dots"><i /><i /><i /></div></div></div>;
}

export default App;
