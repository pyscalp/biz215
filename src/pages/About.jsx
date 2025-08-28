import SectionHeader from '../components/SectionHeader';
import TeamMemberCard from '../components/TeamMemberCard';
import { TEAM_MEMBERS } from '../utils/constants';
import { motion } from 'framer-motion';
import { Building, Heart, Users } from 'lucide-react';

/**
 * About page component.
 */
const About = () => {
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
          <h1 className="text-5xl font-bold mb-4">Tentang Kami</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Membangun Kualitas dan Gaya Sejak Hari Pertama
          </p>
        </div>
      </motion.section>

      {/* Company Story */}
      <section className="container mx-auto px-4 py-16">
        <SectionHeader
          subtitle="Kisah Kami"
          title="Perjalanan Celana Panjang"
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto text-lg text-gray-700 leading-relaxed"
        >
          <p className="mb-6">
            Didirikan pada tahun 20XX, Celana Panjang bermula dari sebuah visi sederhana: menyediakan celana panjang berkualitas tinggi yang tidak hanya nyaman, tetapi juga stylish dan tahan lama. Kami percaya bahwa setiap orang berhak merasa percaya diri dengan apa yang mereka kenakan, dan celana adalah fondasi dari setiap penampilan.
          </p>
          <p className="mb-6">
            Sejak awal, kami berkomitmen pada keunggulan dalam setiap aspek, mulai dari pemilihan bahan baku, proses desain, hingga teknik produksi. Kami bekerja sama dengan pengrajin terbaik dan menggunakan teknologi terkini untuk memastikan setiap jahitan sempurna dan setiap detail diperhatikan.
          </p>
          <p>
            Kini, Celana Panjang telah tumbuh menjadi merek terpercaya yang dikenal akan inovasi, kualitas, dan dedikasinya terhadap kepuasan pelanggan. Kami terus berinovasi, menghadirkan koleksi-koleksi baru yang relevan dengan tren global, namun tetap mempertahankan identitas kami sebagai penyedia celana panjang premium.
          </p>
        </motion.div>
      </section>

      {/* Our Values & Mission */}
      <section className="bg-celana-light py-16">
        <div className="container mx-auto px-4">
          <SectionHeader
            subtitle="Filosofi Kami"
            title="Nilai dan Misi Celana Panjang"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-6 bg-white rounded-lg shadow-md"
            >
              <Heart size={48} className="text-celana-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-celana-dark mb-2">Kualitas Tanpa Kompromi</h3>
              <p className="text-gray-600">
                Kami hanya menggunakan bahan terbaik dan proses produksi yang teliti untuk menjamin setiap produk memenuhi standar tertinggi.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-6 bg-white rounded-lg shadow-md"
            >
              <Users size={48} className="text-celana-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-celana-dark mb-2">Kepuasan Pelanggan</h3>
              <p className="text-gray-600">
                Prioritas utama kami adalah kebahagiaan Anda. Kami mendengarkan dan merespons setiap kebutuhan pelanggan.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="p-6 bg-white rounded-lg shadow-md"
            >
              <Building size={48} className="text-celana-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-celana-dark mb-2">Inovasi Berkelanjutan</h3>
              <p className="text-gray-600">
                Kami terus mencari cara baru untuk meningkatkan desain, kenyamanan, dan fungsionalitas produk kami.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="container mx-auto px-4 py-16">
        <SectionHeader
          subtitle="Bertemu Tim Kami"
          title="Para Ahli di Balik Celana Panjang"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member, index) => (
            <TeamMemberCard
              key={index}
              name={member.name}
              role={member.role}
              bio={member.bio}
              image={member.image}
              delay={index * 0.1}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;