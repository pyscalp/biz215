import { useState } from 'react';
import { useForm } from 'react-hook-form';
import SectionHeader from '../components/SectionHeader';
import FormField from '../components/FormField';
import Button from '../components/Button';
import { Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Contact page component.
 */
const Contact = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitSuccess(false);
    console.log("Form data submitted:", data);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setSubmitSuccess(true);
    reset(); // Clear form after successful submission
  };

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
          <h1 className="text-5xl font-bold mb-4">Hubungi Kami</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Kami siap membantu Anda dengan pertanyaan atau kebutuhan Anda.
          </p>
        </div>
      </motion.section>

      <section className="container mx-auto px-4 py-16">
        <SectionHeader
          subtitle="Kontak"
          title="Mari Berbicara"
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="bg-white p-8 rounded-lg shadow-lg"
          >
            <h3 className="text-2xl font-bold text-celana-dark mb-6">Kirim Pesan kepada Kami</h3>
            <form onSubmit={handleSubmit(onSubmit)}>
              <FormField
                label="Nama Lengkap"
                name="fullName"
                type="text"
                register={register('fullName', { required: 'Nama lengkap wajib diisi' })}
                error={errors.fullName?.message}
                placeholder="Nama Anda"
              />
              <FormField
                label="Email"
                name="email"
                type="email"
                register={register('email', {
                  required: 'Email wajib diisi',
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                    message: 'Format email tidak valid',
                  },
                })}
                error={errors.email?.message}
                placeholder="email@example.com"
              />
              <FormField
                label="Subjek"
                name="subject"
                type="text"
                register={register('subject', { required: 'Subjek wajib diisi' })}
                error={errors.subject?.message}
                placeholder="Subjek pesan Anda"
              />
              <FormField
                label="Pesan Anda"
                name="message"
                type="textarea"
                isTextArea={true}
                register={register('message', { required: 'Pesan wajib diisi' })}
                error={errors.message?.message}
                placeholder="Tulis pesan Anda di sini..."
              />
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full mt-4"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
              </Button>
              {submitSuccess && (
                <p className="mt-4 text-center text-celana-accent">Pesan Anda berhasil terkirim! Kami akan segera menghubungi Anda.</p>
              )}
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col space-y-8"
          >
            {/* Contact Details */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-celana-dark mb-6">Detail Kontak</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail size={24} className="text-celana-accent mr-4" />
                  <div>
                    <p className="font-semibold text-gray-700">Email:</p>
                    <a href="mailto:info@celanapanjang.com" className="text-gray-600 hover:text-celana-accent">info@celanapanjang.com</a>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone size={24} className="text-celana-accent mr-4" />
                  <div>
                    <p className="font-semibold text-gray-700">Telepon:</p>
                    <a href="tel:+6281234567890" className="text-gray-600 hover:text-celana-accent">+62 812 3456 7890</a>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPin size={24} className="text-celana-accent mr-4" />
                  <div>
                    <p className="font-semibold text-gray-700">Alamat:</p>
                    <p className="text-gray-600">Jl. Fashion No. 123, Kebayoran Baru, Jakarta Selatan, Indonesia</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white p-4 rounded-lg shadow-lg overflow-hidden">
              <h3 className="text-2xl font-bold text-celana-dark mb-4">Lokasi Kami</h3>
              <div className="aspect-w-16 aspect-h-9 w-full h-64 bg-gray-200 rounded-md flex items-center justify-center text-gray-500">
                {/* Placeholder for Google Maps iframe or image */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.360604179679!2d106.820935314769!3d-6.21971799549929!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e19f7b0b1f%3A0x4e6b0b1f0b1f0b1f!2sBundaran%20HI!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Our Location on Map"
                ></iframe>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;