import React from 'react';
import { BookOpen, Users2, Sparkles, HeartHandshake, CheckCircle2, Heart, ArrowRight } from 'lucide-react';

export const About: React.FC = () => {
  const coreValues = [
    {
      id: 'edukasi',
      title: 'Edukasi',
      subtitle: 'Informasi Akurat',
      description: 'Memberikan informasi dan edukasi yang bermanfaat bagi remaja seputar kesehatan reproduksi, gizi, dan masa depan.',
      icon: BookOpen,
      gradient: 'from-blue-500 to-blue-700',
      lightBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
      ringColor: 'ring-blue-200',
      number: '01',
    },
    {
      id: 'kolaborasi',
      title: 'Kolaborasi',
      subtitle: 'Sinergi Lintas Sektor',
      description: 'Membangun kerja sama dengan berbagai pihak untuk menciptakan kegiatan positif, kreatif, dan berdampak luas bagi seluruh siswa.',
      icon: Users2,
      gradient: 'from-sky-500 to-blue-600',
      lightBg: 'bg-sky-50',
      iconColor: 'text-sky-600',
      ringColor: 'ring-sky-200',
      number: '02',
    },
    {
      id: 'pengembangan',
      title: 'Pengembangan Diri',
      subtitle: 'Eksplorasi Potensi',
      description: 'Mendorong remaja untuk mengembangkan potensi, kreativitas, kepemimpinan, dan keterampilan hidup secara optimal.',
      icon: Sparkles,
      gradient: 'from-cyan-500 to-sky-600',
      lightBg: 'bg-cyan-50',
      iconColor: 'text-cyan-600',
      ringColor: 'ring-cyan-200',
      number: '03',
    },
    {
      id: 'kepedulian',
      title: 'Kepedulian',
      subtitle: 'Empati & Safe Space',
      description: 'Menciptakan lingkungan yang mendukung remaja untuk saling peduli, mendengarkan, dan saling menguatkan dengan tulus.',
      icon: HeartHandshake,
      gradient: 'from-blue-600 to-indigo-700',
      lightBg: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
      ringColor: 'ring-indigo-200',
      number: '04',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/80 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sky-50/60 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-5">
          <div className="badge-blue mx-auto">
            <Heart className="w-3.5 h-3.5 fill-blue-500 text-blue-500" />
            <span>Mengenal PIK-R</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
            Tentang <span className="text-gradient">PIK-R</span> Sekolah
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            <strong className="text-blue-700 font-bold">PIK-R (Pusat Informasi dan Konseling Remaja)</strong> merupakan wadah kegiatan yang dikelola{' '}
            <span className="text-blue-600 font-semibold">oleh, dari, dan untuk remaja</span> sebagai ruang untuk memperoleh informasi, edukasi, konseling, serta mengembangkan kemampuan diri secara optimal.
          </p>
        </div>

        {/* Blue Banner Quote */}
        <div className="mb-16 relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-blue-600 to-sky-600" />
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-sky-500/30 to-transparent" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-2xl" />

          <div className="relative z-10 p-8 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-3">
              <span className="text-[11px] font-black uppercase tracking-widest text-sky-300">Prinsip Utama Kami</span>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-display font-black leading-snug text-white">
                "Bukan sekadar organisasi — ruang aman untuk bertumbuh, berani berekspresi, dan saling menguatkan."
              </h3>
              <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
                Kami percaya setiap remaja memiliki keunikan dan potensi luar biasa untuk menjadi agen perubahan positif.
              </p>
            </div>
            <div className="md:col-span-4 flex flex-col gap-3">
              {[
                'Konseling Ramah & Rahasia',
                'Komunitas Terbuka & Suportif',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-2xl border border-white/15">
                  <CheckCircle2 className="w-4 h-4 text-sky-300 shrink-0" />
                  <span className="text-xs font-semibold text-blue-100">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Core Values */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreValues.map((value) => {
            const Icon = value.icon;
            return (
              <div key={value.id} className="group card-blue rounded-3xl p-6 sm:p-7 flex flex-col gap-5 relative overflow-hidden">
                {/* Top shimmer bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${value.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-t-3xl`} />

                {/* Number */}
                <div className="flex items-start justify-between">
                  <div className={`w-14 h-14 rounded-2xl ${value.lightBg} flex items-center justify-center ring-4 ${value.ringColor} ring-opacity-0 group-hover:ring-opacity-100 transition-all duration-300`}>
                    <Icon className={`w-7 h-7 ${value.iconColor} group-hover:scale-110 transition-transform duration-300`} />
                  </div>
                  <span className="text-3xl font-display font-black text-blue-100 group-hover:text-blue-200 transition-colors">
                    {value.number}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <span className={`text-[10px] font-black uppercase tracking-widest ${value.iconColor}`}>
                    {value.subtitle}
                  </span>
                  <h3 className="text-xl font-display font-extrabold text-slate-900">{value.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{value.description}</p>
                </div>

                {/* Footer */}
                <div className="mt-auto pt-4 border-t border-blue-100/70 flex items-center gap-1.5 text-xs font-bold text-blue-400 group-hover:text-blue-600 transition-colors">
                  <span>Pilar Nilai PIK-R</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
