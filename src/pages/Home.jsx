import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import { SERVICES_DATA, TESTIMONIALS_DATA } from '../utils/constants';

/**
 * Home page component.
 */
const Home = () => {
  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, delay: 0.6 } },
  };

  return (
    <div className="pt-16 pb-12">
      {/* Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden"
        style={{
          backgroundImage: 'url(/images/hero-bg.svg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-celana-dark bg-opacity-70"></div>
        <div className="relative z-10 p-4 max-w-4xl mx-auto">
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="text-5xl md:text-7xl font-bold leading-tight mb-6"
          >
            Kualitas dan Gaya dalam Setiap Jahitan
          </motion.h1>
          <motion.p
            initial="hidden"
            animate="visible"
            variants={textVariants}
            transition={{ delay: 0.3, ...textVariants.visible.transition }}
            className="text-xl md:text-2xl mb-8"
          >
            Temukan koleksi celana panjang premium yang dirancang untuk kenyamanan, daya tahan, dan penampilan yang tak tertandingi.
          </motion.p>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={buttonVariants}
          >
            <Link to="/gallery">
              <Button variant="primary" size="lg">
                Jelajahi Koleksi Kami
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="container mx-auto px-4 py-16">
        <SectionHeader
          subtitle="Apa yang Kami Tawarkan"
          title="Layanan Unggulan Kami"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.slice(0, 3).map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              icon={service.icon}
              delay={index * 0.1}
            />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/services">
            <Button variant="secondary" size="md">
              Lihat Semua Layanan
            </Button>
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-celana-light py-16">
        <div className="container mx-auto px-4">
          <SectionHeader
            subtitle="Apa Kata Mereka"
            title="Ulasan Pelanggan Kami"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS_DATA.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                quote={testimonial.quote}
                author={testimonial.author}
                position={testimonial.position}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-celana-accent text-white py-16 text-center">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Siap Tampil Beda?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl mb-8 max-w-3xl mx-auto"
          >
            Jangan lewatkan kesempatan untuk memiliki celana panjang dengan kualitas dan desain terbaik.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link to="/contact">
              <Button variant="secondary" size="lg">
                Hubungi Kami Sekarang
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;