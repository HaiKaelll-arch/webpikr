import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { X, Send, CheckCircle2, Heart, Mail, Loader2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

// ============================================================
// KONFIGURASI EMAILJS
// Daftar gratis di: https://www.emailjs.com/
// Lalu isi nilai di bawah ini:
// ============================================================
const EMAILJS_SERVICE_ID  = 'service_618sntr';
const EMAILJS_TEMPLATE_ID = 'template_z3jmjdq';
const EMAILJS_PUBLIC_KEY  = '5Jyiza1_ic24gLXpE';
// ============================================================

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    grade: '',
    topic: 'Informasi Umum',
    message: '',
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const templateParams = {
      from_name:    formData.name,
      from_grade:   formData.grade,
      topic:        formData.topic,
      message:      formData.message,
      to_email:     'pikrsmkjp@gmail.com',
      reply_to:     'no-reply@pikr.web.id',
    };

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      setSubmitted(true);
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          colors: ['#2563eb', '#38bdf8', '#60a5fa', '#93c5fd', '#ffffff'],
        });
      } catch {
        // fallback
      }
    } catch (err) {
      console.error('EmailJS error:', err);
      setError('Gagal mengirim pesan. Silakan coba lagi atau hubungi kami langsung.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setError(null);
    setFormData({ name: '', grade: '', topic: 'Informasi Umum', message: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-blue-950/80 backdrop-blur-md transition-opacity"
        onClick={handleReset}
      />

      {/* Modal Container */}
      <div className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl shadow-blue-900/40 border border-blue-100 overflow-hidden z-10 p-6 sm:p-8">
        {/* Top Shimmer Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-sky-400 to-cyan-400" />

        {/* Close Button */}
        <button
          onClick={handleReset}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors focus:outline-none"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div className="space-y-5">
            <div className="space-y-1.5">
              <div className="badge-blue">
                <Heart className="w-3.5 h-3.5 fill-blue-500 text-blue-500" />
                <span>Terhubung dengan Kami</span>
              </div>
              <h3 className="text-2xl font-display font-extrabold text-slate-900 tracking-tight">
                Pusat Informasi &amp; Konseling
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Punya pertanyaan seputar program kerja PIK-R, ingin kolaborasi, atau ingin konsultasi sebaya? Kirim pesanmu langsung ke <strong>pikrsmkjp@gmail.com</strong>!
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Nama / Nama Panggilan
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Rian / Anonim"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-blue-100 bg-blue-50/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all placeholder:text-slate-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Kelas / Organisasi
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: XI MIPA 1 / OSIS"
                    value={formData.grade}
                    onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-blue-100 bg-blue-50/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Topik Pembahasan
                  </label>
                  <select
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-blue-100 bg-blue-50/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all text-slate-700"
                  >
                    <option value="Informasi Umum">Informasi Umum PIK-R</option>
                    <option value="Program Kerja">Pertanyaan Program Kerja</option>
                    <option value="Kolaborasi">Peluang Kolaborasi Organisasi</option>
                    <option value="Konseling">Info Jadwal Konselor Sebaya</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Pesan atau Aspirasi
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Tuliskan pesanmu dengan bebas dan nyaman..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-blue-100 bg-blue-50/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all placeholder:text-slate-400"
                />
              </div>

              {/* Error message */}
              {error && (
                <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary flex items-center justify-center gap-2 text-sm shadow-blue-sm hover:shadow-blue-md disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Mengirim...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Kirim Pesan Sekarang</span>
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-4 space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-sky-400 text-white flex items-center justify-center mx-auto shadow-blue-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-2xl font-display font-extrabold text-slate-900">
                Pesan Terkirim! 🎉
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                Terima kasih, <strong>{formData.name}</strong>! Pesanmu telah langsung dikirim ke Gmail PIK-R. Tim kami akan segera merespons.
              </p>
            </div>

            {/* Email info card */}
            <div className="bg-blue-50/80 border border-blue-200 rounded-2xl p-3.5 text-left space-y-2 text-xs">
              <div className="flex items-center justify-between text-blue-900 font-bold border-b border-blue-100 pb-2">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-blue-600" />
                  Terkirim ke
                </span>
                <span className="text-blue-700 bg-white px-2.5 py-0.5 rounded-full border border-blue-200 font-mono text-[11px]">
                  pikrsmkjp@gmail.com
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-slate-600 pt-0.5">
                <div>
                  <span className="font-semibold text-slate-500 block">Topik:</span>
                  <span className="text-slate-800 font-medium">{formData.topic}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-500 block">Pengirim:</span>
                  <span className="text-slate-800 font-medium">{formData.name} ({formData.grade})</span>
                </div>
              </div>
            </div>

            <div className="pt-1">
              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 transition-all shadow-blue-sm"
              >
                Selesai &amp; Tutup
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
