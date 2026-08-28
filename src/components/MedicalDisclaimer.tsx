import React from 'react';
import { AlertTriangle, ShieldAlert, X, Info } from 'lucide-react';

export interface MedicalDisclaimerProps {
  variant?: 'banner' | 'card' | 'footer' | 'modal';
  isOpen?: boolean;
  onClose?: () => void;
  className?: string;
  showTitle?: boolean;
}

export const MedicalDisclaimer: React.FC<MedicalDisclaimerProps> = ({
  variant = 'card',
  isOpen = true,
  onClose,
  className = '',
  showTitle = true,
}) => {
  if (variant === 'modal') {
    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
        <div className={`bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden border border-amber-200 ${className}`}>
          {/* Header */}
          <div className="flex items-center justify-between p-4 sm:p-5 border-b border-amber-100 bg-amber-50/70">
            <div className="flex items-center gap-2.5 text-amber-800">
              <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
              <h3 className="font-bold text-base text-amber-900">
                Penolakan Tanggung Jawab Medis (Medical Disclaimer)
              </h3>
            </div>
            {onClose && (
              <button
                onClick={onClose}
                className="p-1.5 text-amber-700 hover:text-amber-950 hover:bg-amber-100 rounded-lg transition-colors"
                aria-label="Tutup Disclaimer"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Body */}
          <div className="p-5 sm:p-6 space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed max-h-[70vh] overflow-y-auto">
            <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-xs font-semibold flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                Sistem ini <strong>TIDAK digunakan untuk diagnosis medis</strong>, keputusan terapi klinis, atau menggantikan peran tenaga kesehatan profesional.
              </span>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider text-slate-500">
                Ketentuan Penggunaan Informasi Kesehatan:
              </h4>

              <ul className="space-y-2.5 list-disc list-inside text-slate-600 text-xs">
                <li>
                  <strong className="text-slate-800">Hanya untuk Skrining & Edukasi:</strong> Seluruh indikator, grafik standar WHO, status antropometri, dan hasil analisis/prediksi AI dalam sistem ini hanya bersifat alat pemantauan pertumbuhan dan edukasi awal.
                </li>
                <li>
                  <strong className="text-slate-800">Konsultasi Dokter/Nakes:</strong> Hasil pengukuran tidak menggantikan diagnosis resmi. Selalu konsultasikan kondisi kesehatan dan pertumbuhan anak secara langsung kepada Dokter Spesialis Anak (Sp.A), Dokter, Bidan, atau Ahli Gizi di Posyandu/Puskesmas/Rumah Sakit.
                </li>
                <li>
                  <strong className="text-slate-800">Penanganan Darurat:</strong> Jika anak menunjukkan gejala penyakit serius atau kondisi medis darurat, segera bawa anak ke fasilitas pelayanan kesehatan terdekat tanpa menunda.
                </li>
              </ul>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs shadow-sm transition-all"
            >
              Saya Mengerti & Memahami
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'banner') {
    return (
      <div className={`bg-amber-50/90 border border-amber-200/80 rounded-xl p-3.5 sm:p-4 text-amber-900 text-xs sm:text-sm shadow-sm flex items-start gap-3 ${className}`}>
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="flex-1 space-y-1">
          {showTitle && (
            <p className="font-bold text-amber-950 text-xs uppercase tracking-wider">
              Disclaimer Diagnosis Medis
            </p>
          )}
          <p className="text-xs text-amber-900/90 leading-relaxed">
            Sistem ini bertujuan untuk skrining awal & pemantauan tumbuh kembang anak, <strong>bukan untuk diagnosis medis atau menggantikan saran dokter/tenaga kesehatan resmi</strong>. Konsultasikan selalu perkembangan si kecil ke Posyandu, Puskesmas, atau Dokter Anak.
          </p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="p-1 text-amber-700 hover:text-amber-950 rounded-md transition-colors shrink-0"
            aria-label="Tutup Disclaimer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className={`text-[11px] text-slate-400 border-t border-slate-200/60 pt-4 mt-6 text-center leading-relaxed ${className}`}>
        <p className="flex items-center justify-center gap-1.5 font-medium text-slate-500 mb-1">
          <Info className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          <span>Medical Disclaimer</span>
        </p>
        <p className="max-w-2xl mx-auto text-slate-400">
          Sistem ini disediakan semata-mata untuk tujuan pemantauan mandiri dan edukasi tumbuh kembang anak. Hasil kalkulasi z-score maupun prediksi AI <strong>tidak bersifat diagnosis medis</strong> dan tidak menggantikan pemeriksaan profesional oleh dokter atau tenaga kesehatan.
        </p>
      </div>
    );
  }

  // Default: 'card'
  return (
    <div className={`bg-amber-50/60 border border-amber-200/70 rounded-2xl p-4 sm:p-5 text-slate-700 shadow-sm ${className}`}>
      <div className="flex items-center gap-2.5 mb-2.5">
        <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
        <h4 className="font-bold text-xs uppercase tracking-wider text-amber-900">
          Penolakan Tanggung Jawab Medis (Medical Disclaimer)
        </h4>
      </div>
      <p className="text-xs text-slate-600 leading-relaxed">
        Sistem ini <strong>bukan merupakan alat diagnosis medis</strong>. Informasi, kalkulasi pertumbuhan WHO, dan prediksi AI yang ditampilkan berfungsi sebagai saran dan pemantauan awal. Selalu konsultasikan hasil kesehatan anak Anda secara resmi dengan dokter atau tenaga kesehatan (Nakes) berwenang.
      </p>
    </div>
  );
};

export default MedicalDisclaimer;
