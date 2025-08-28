import SectionHeader from '../components/SectionHeader';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import { SERVICES_DATA } from '../utils/constants';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

/**
 * Services page component.
 */
const Services = () => {
  return (
    <div className="pt-16 pb-12">
      {/* Hero Banner */}
      <motion.section
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-celana-dark to-celana-text text-white py-20 text-center"
      >
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Layanan Kami</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Solusi Lengkap untuk Kebutuhan Celana Panjang Anda
          </p>
        </div>
      </motion.section>

      {/* All Services Section */}
      <section className="container mx-auto px-4 py-16">
        <SectionHeader
          subtitle="Penawaran Kami"
          title="Layanan Komprehensif"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              icon={service.icon}
              delay={index * 0.1}
            />
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-celana-light py-16">
        <div className="container mx-auto px-4">
          <SectionHeader
            subtitle="Investasi Gaya Anda"
            title="Pilihan Harga Fleksibel"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pricing Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-8 rounded-lg shadow-lg text-center flex flex-col"
            >
              <h3 className="text-2xl font-bold text-celana-dark mb-4">Basic</h3>
              <p className="text-5xl font-extrabold text-celana-accent mb-6">
                Rp 299K<span className="text-lg text-gray-500">/item</span>
              </p>
              <ul className="text-gray-700 text-left mb-8 flex-grow space-y-2">
                <li className="flex items-center"><CheckCircle size={20} className="text-celana-accent mr-2" /> Desain Standar</li>
                <li className="flex items-center"><CheckCircle size={20} className="text-celana-accent mr-2" /> Bahan Pilihan</li>
                <li className="flex items-center"><CheckCircle size={20} className="text-celana-accent mr-2" /> Garansi 1 Bulan</li>
                <li className="flex items-center"><CheckCircle size={20} className="text-celana-accent mr-2" /> Pengiriman Reguler</li>
              </ul>
              <Button variant="outline" size="md" className="w-full">Pilih Paket</Button>
            </motion.div>

            {/* Pricing Card 2 (Featured) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-celana-dark text-white p-8 rounded-lg shadow-xl text-center flex flex-col transform scale-105"
            >
              <h3 className="text-2xl font-bold mb-4">Premium</h3>
              <p className="text-5xl font-extrabold text-celana-accent mb-6">
                Rp 499K<span className="text-lg text-gray-300">/item</span>
              </p>
              <ul className="text-gray-200 text-left mb-8 flex-grow space-y-2">
                <li className="flex items-center"><CheckCircle size={20} className="text-celana-accent mr-2" /> Desain Eksklusif</li>
                <li className="flex items-center"><CheckCircle size={20} className="text-celana-accent mr-2" /> Bahan Premium</li>
                <li className="flex items-center"><CheckCircle size={20} className="text-celana-accent mr-2" /> Garansi 3 Bulan</li>
                <li className="flex items-center"><CheckCircle size={20} className="text-celana-accent mr-2" /> Pengiriman Prioritas</li>
                <li className="flex items-center"><CheckCircle size={20} className="text-celana-accent mr-2" /> Konsultasi Gaya</li>
              </ul>
              <Button variant="primary" size="lg" className="w-full">Pilih Paket</Button>
            </motion.div>

            {/* Pricing Card 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white p-8 rounded-lg shadow-lg text-center flex flex-col"
            >
              <h3 className="text-2xl font-bold text-celana-dark mb-4">Custom</h3>
              <p className="text-5xl font-extrabold text-celana-accent mb-6">
                Rp 799K<span className="text-lg text-gray-500">/item</span>
              </p>
              <ul className="text-gray-700 text-left mb-8 flex-grow space-y-2">
                <li className="flex items-center"><CheckCircle size={20} className="text-celana-accent mr-2" /> Desain Personal</li>
                <li className="flex items-center"><CheckCircle size={20} className="text-celana-accent mr-2" /> Bahan Pilihan Khusus</li>
                <li className="flex items-center"><CheckCircle size={20} className="text-celana-accent mr-2" /> Garansi 6 Bulan</li>
                <li className="flex items-center"><CheckCircle size={20} className="text-celana-accent mr-2" /> Pengiriman Instan</li>
                <li className="flex items-center"><CheckCircle size={20} className="text-celana-accent mr-2" /> Fitting Eksklusif</li>
              </ul>
              <Button variant="outline" size="md" className="w-full">Pilih Paket</Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <SectionHeader
          subtitle="Mengapa Memilih Kami"
          title="Fitur Unggulan Celana Panjang"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="/images/about-team.svg" // Reusing placeholder, ideally a product image
              alt="Celana Panjang Features"
              className="rounded-lg shadow-lg w-full h-auto object-cover"
              loading="lazy"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="flex items-start">
              <CheckCircle size={32} className="text-celana-accent flex-shrink-0 mt-1 mr-4" />
              <div>
                <h3 className="text-xl font-semibold text-celana-dark mb-1">Desain Ergonomis</h3>
                <p className="text-gray-600">
                  Dirancang untuk kenyamanan maksimal sepanjang hari, mengikuti bentuk tubuh Anda dengan sempurna.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle size={32} className="text-celana-accent flex-shrink-0 mt-1 mr-4" />
              <div>
                <h3 className="text-xl font-semibold text-celana-dark mb-1">Bahan Anti-Kerut</h3>
                <p className="text-gray-600">
                  Tetap rapi dan bebas kerut, cocok untuk gaya hidup aktif dan profesional.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle size={32} className="text-celana-accent flex-shrink-0 mt-1 mr-4" />
              <div>
                <h3 className="text-xl font-semibold text-celana-dark mb-1">Pilihan Warna Beragam</h3>
                <p className="text-gray-600">
                  Tersedia dalam berbagai pilihan warna klasik dan modern yang mudah dipadukan.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle size={32} className="text-celana-accent flex-shrink-0 mt-1 mr-4" />
              <div>
                <h3 className="text-xl font-semibold text-celana-dark mb-1">Jahitan Presisi</h3>
                <p className="text-gray-600">
                  Setiap jahitan dikerjakan dengan presisi tinggi, menjamin kekuatan dan estetika produk.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;