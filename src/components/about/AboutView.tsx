'use client';

import { motion } from 'framer-motion';
import { Target, Eye, Award, Users, BookOpen, CheckCircle } from 'lucide-react';

export function AboutView() {
  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4">Tentang Pena Elit Akademika</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Kami hadir sebagai solusi premium untuk permasalahan akademik mahasiswa Indonesia.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg border border-border/50 p-8 lg:p-12 mb-12">
          <div className="grid lg:grid-cols-2 gap-10">
            <div>
              <h2 className="font-serif text-2xl font-bold text-charcoal mb-4">Cerita Kami</h2>
              <div className="space-y-4 text-sm text-charcoal-light leading-relaxed">
                <p>
                  Pena Elit Akademika didirikan oleh sekelompok akademisi dan profesional yang memahami 
                  betapa menantangnya perjalanan menyelesaikan skripsi, tesis, dan disertasi. 
                  Kami percaya setiap mahasiswa berhak mendapatkan dukungan berkualitas tinggi.
                </p>
                <p>
                  Dengan tim konsultan berpengalaman dari berbagai universitas ternama di Indonesia, 
                  kami telah membantu lebih dari 500 mahasiswa dari 50+ universitas untuk lulus tepat waktu 
                  dengan hasil yang membanggakan.
                </p>
                <p>
                  Inovasi terbaru kami, fitur Generator Judul Skripsi AI, memungkinkan mahasiswa 
                  mendapatkan inspirasi judul penelitian yang kreatif dan orisinal dalam hitungan detik.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-teal/5 rounded-xl p-5 text-center">
                <Target className="w-8 h-8 text-teal mx-auto mb-2" />
                <h3 className="font-serif font-bold text-charcoal mb-1">Misi</h3>
                <p className="text-xs text-muted-foreground">Menyediakan solusi akademik premium yang terjangkau untuk semua mahasiswa Indonesia</p>
              </div>
              <div className="bg-gold/5 rounded-xl p-5 text-center">
                <Eye className="w-8 h-8 text-gold mx-auto mb-2" />
                <h3 className="font-serif font-bold text-charcoal mb-1">Visi</h3>
                <p className="text-xs text-muted-foreground">Menjadi platform layanan akademik terdepan dan terpercaya di Asia Tenggara</p>
              </div>
              <div className="bg-teal/5 rounded-xl p-5 text-center">
                <Award className="w-8 h-8 text-teal mx-auto mb-2" />
                <h3 className="font-serif font-bold text-charcoal mb-1">Kualitas</h3>
                <p className="text-xs text-muted-foreground">Standar kualitas tinggi dengan konsultan bersertifikasi dan bergelar master/doktor</p>
              </div>
              <div className="bg-gold/5 rounded-xl p-5 text-center">
                <Users className="w-8 h-8 text-gold mx-auto mb-2" />
                <h3 className="font-serif font-bold text-charcoal mb-1">Tim Ahli</h3>
                <p className="text-xs text-muted-foreground">50+ konsultan ahli dari berbagai disiplin ilmu dan universitas terkemuka</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h2 className="font-serif text-2xl font-bold text-charcoal mb-6 text-center">Mengapa Memilih Kami?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: CheckCircle, title: 'Garansi Kepuasan', desc: 'Jika tidak puas, kami akan merevisi hingga Anda 100% puas.' },
              { icon: BookOpen, title: 'Konsultan Bersertifikat', desc: 'Semua konsultan memiliki gelar minimal S2 dari universitas terkemuka.' },
              { icon: Award, title: '98% Tingkat Kepuasan', desc: 'Dibuktikan dengan ratusan testimoni positif dari mahasiswa.' },
              { icon: Users, title: '1-on-1 Bimbingan', desc: 'Konsultasi privat langsung dengan ahli, bukan template umum.' },
              { icon: Target, title: 'Tepat Waktu', desc: 'Komitmen deadline. 95% klien kami lulus tepat waktu.' },
              { icon: BookOpen, title: 'Multi Disiplin', desc: 'Melayani 50+ jurusan dari berbagai fakultas dan universitas.' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl border border-border/50 p-6 hover:border-teal/30 hover:shadow-md transition-all">
                <item.icon className="w-6 h-6 text-teal mb-3" />
                <h3 className="font-semibold text-sm text-charcoal mb-1">{item.title}</h3>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}