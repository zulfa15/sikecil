import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, ChevronDown, ChevronUp, MessageCircle, Utensils, Heart, AlertCircle, CheckCircle, ShieldAlert } from 'lucide-react';
import { Gender } from '../types';

interface AIResponseCardProps {
  stuntingStatus: string | null | undefined;
  weightStatus: string | null | undefined;
  ageMonths: number;
  gender: Gender;
  childName?: string;
  midwifePhone?: string; // optional WA phone number
}

interface NutritionTip {
  food: string;
  benefit: string;
  emoji: string;
}

interface AIResponse {
  severity: 'critical' | 'warning' | 'good';
  title: string;
  message: string;
  detail: string;
  nutritionTips: NutritionTip[];
  actionTitle: string;
  actionItems: string[];
}

function getAgeGroup(months: number): string {
  if (months < 6) return '0-6 bulan';
  if (months < 12) return '6-12 bulan';
  if (months < 24) return '12-24 bulan';
  if (months < 36) return '2-3 tahun';
  return '3-5 tahun';
}

function generateAIResponse(
  stuntingStatus: string | null | undefined,
  weightStatus: string | null | undefined,
  ageMonths: number,
  childName: string,
  gender: Gender
): AIResponse {
  const name = childName || 'Si Kecil';
  const ageGroup = getAgeGroup(ageMonths);

  // Nutrition lookup by age group
  const nutritionByAge: Record<string, NutritionTip[]> = {
    '0-6 bulan': [
      { food: 'ASI Eksklusif', benefit: 'Sumber gizi sempurna untuk bayi 0-6 bulan, tingkatkan frekuensi menyusui', emoji: '🤱' },
      { food: 'Susui On-demand', benefit: 'Minimal 8-12x sehari agar produksi ASI optimal dan berat badan naik', emoji: '⏰' },
      { food: 'Posisi menyusui tepat', benefit: 'Pastikan pelekatan (latch) benar agar bayi mendapat cukup ASI', emoji: '👶' },
    ],
    '6-12 bulan': [
      { food: 'Bubur susu / MPASI halus', benefit: 'Sumber karbohidrat dan energi untuk mendukung pertumbuhan cepat', emoji: '🍚' },
      { food: 'Hati ayam / sapi', benefit: 'Kaya zat besi dan zinc, penting untuk cegah anemia dan pertumbuhan otak', emoji: '🍖' },
      { food: 'Telur kuning', benefit: 'Sumber protein, lemak sehat, dan kolin untuk perkembangan otak', emoji: '🥚' },
      { food: 'Labu kuning / ubi', benefit: 'Kaya beta-karoten (vitamin A) untuk imun dan mata yang sehat', emoji: '🎃' },
    ],
    '12-24 bulan': [
      { food: 'Nasi tim / nasi biasa', benefit: 'Sumber energi utama, berikan 3x sehari bersama lauk pauk', emoji: '🍚' },
      { food: 'Ikan laut (salmon, tuna)', benefit: 'Omega-3 dan DHA untuk perkembangan otak dan tinggi badan optimal', emoji: '🐟' },
      { food: 'Kacang-kacangan', benefit: 'Protein nabati dan zinc untuk pertumbuhan tinggi badan', emoji: '🫘' },
      { food: 'Susu UHT / formula', benefit: 'Kalsium dan vitamin D untuk kepadatan tulang', emoji: '🥛' },
      { food: 'Sayur hijau (bayam, brokoli)', benefit: 'Zat besi, folat, dan serat untuk kesehatan darah dan pencernaan', emoji: '🥦' },
    ],
    '2-3 tahun': [
      { food: 'Telur & daging ayam', benefit: 'Protein lengkap untuk mendukung pertumbuhan massa otot dan tinggi', emoji: '🥚' },
      { food: 'Ikan & seafood', benefit: 'Omega-3, DHA, dan zinc penting untuk otak serta pertumbuhan', emoji: '🐟' },
      { food: 'Kacang hijau / edamame', benefit: 'Protein + zat besi untuk mencegah stunting dan anemia', emoji: '🫘' },
      { food: 'Susu + keju', benefit: 'Kalsium tinggi untuk pertumbuhan tulang yang optimal', emoji: '🧀' },
      { food: 'Buah-buahan segar', benefit: 'Vitamin C meningkatkan penyerapan zat besi dari makanan lain', emoji: '🍊' },
    ],
    '3-5 tahun': [
      { food: 'Nasi + lauk hewani', benefit: 'Kombinasi karbohidrat dan protein untuk energi serta pertumbuhan', emoji: '🍱' },
      { food: 'Daging merah (sapi)', benefit: 'Protein dan zat besi heme paling mudah diserap tubuh anak', emoji: '🥩' },
      { food: 'Susu & produk susu', benefit: 'Kalsium dan fosfor untuk tulang kuat dan pertumbuhan tinggi', emoji: '🥛' },
      { food: 'Sayuran beragam', benefit: 'Berbagai vitamin dan mineral untuk imunitas dan metabolisme', emoji: '🥗' },
      { food: 'Kacang tanah / selai kacang', benefit: 'Kalori padat dan protein untuk mengejar ketertinggalan berat badan', emoji: '🥜' },
    ],
  };

  const tips = nutritionByAge[ageGroup] || nutritionByAge['12-24 bulan'];

  const isStuntingSevere = stuntingStatus === 'Sangat Pendek';
  const isStunting = stuntingStatus === 'Pendek';
  const isWeightSevere = weightStatus === 'Sangat Kurang';
  const isWeightLow = weightStatus === 'Kurang';
  const isWeightHigh = weightStatus === 'Risiko Berat Badan Lebih';

  if (isStuntingSevere || isWeightSevere) {
    return {
      severity: 'critical',
      title: `Perhatian Khusus Diperlukan untuk ${name}`,
      message: `Hasil pengukuran menunjukkan ${name} memerlukan perhatian segera. ${isStuntingSevere ? 'Tinggi badan berada di bawah -3 SD (Sangat Pendek / Severely Stunted).' : ''} ${isWeightSevere ? 'Berat badan sangat kurang (-3 SD).' : ''} Kondisi ini bisa diatasi lebih baik jika segera ditangani bersama tenaga kesehatan.`,
      detail: `Jangan panik, Bunda/Ayah! Kondisi ini dapat diperbaiki dengan intervensi gizi yang tepat. ${name} butuh asupan kalori dan protein lebih tinggi dari biasanya. Lakukan kunjungan ke Posyandu atau puskesmas secepatnya untuk mendapatkan PMT (Pemberian Makanan Tambahan) dan pendampingan dari nakes.`,
      nutritionTips: tips,
      actionTitle: 'Langkah Segera yang Perlu Dilakukan:',
      actionItems: [
        'Segera hubungi bidan atau petugas Posyandu terdekat',
        'Minta rujukan untuk program PMT (Pemberian Makanan Tambahan)',
        'Catat pola makan anak sehari-hari untuk dilaporkan ke nakes',
        'Pastikan anak tidak sakit (infeksi menghambat pertumbuhan)',
        'Timbang ulang dalam 1 bulan untuk memantau perkembangan',
      ],
    };
  }

  if (isStunting || isWeightLow) {
    return {
      severity: 'warning',
      title: `${name} Perlu Perhatian Gizi Lebih`,
      message: `${name} terdeteksi ${isStunting ? 'berisiko stunting (Pendek / -2 SD)' : ''} ${isStunting && isWeightLow ? 'dan ' : ''}${isWeightLow ? 'berat badan kurang' : ''}. Ini adalah tanda awal yang masih sangat bisa diperbaiki dengan pola makan yang tepat!`,
      detail: `Kabar baiknya — kondisi ini masih sangat responsif terhadap perubahan pola makan. Fokus pada makanan kaya protein hewani, zat besi, dan kalsium. Berikan porsi lebih sering (5-6x sehari) dengan makanan bergizi padat.`,
      nutritionTips: tips,
      actionTitle: 'Yang Perlu Dilakukan Sekarang:',
      actionItems: [
        'Tingkatkan porsi protein hewani (telur, ikan, daging) setiap hari',
        'Berikan makanan 5-6x sehari dengan porsi kecil tapi sering',
        'Konsultasikan ke bidan atau Posyandu untuk pemantauan rutin',
        'Hindari makanan tinggi gula/junk food yang mengenyangkan tanpa gizi',
        'Lakukan pengukuran ulang dalam 1 bulan untuk melihat progress',
      ],
    };
  }

  if (isWeightHigh) {
    return {
      severity: 'warning',
      title: `Waspadai Risiko Berat Badan Berlebih`,
      message: `Berat badan ${name} menunjukkan risiko overweight (+2 SD). Tinggi badan yang baik namun berat berlebih perlu diimbangi dengan pola makan seimbang dan aktivitas fisik cukup.`,
      detail: `Ini bukan berarti ${name} tidak sehat, namun perlu diperhatikan agar tidak berkembang menjadi obesitas. Fokus pada kualitas makanan, bukan mengurangi porsi secara drastis — anak tetap butuh gizi untuk tumbuh.`,
      nutritionTips: [
        { food: 'Sayuran & buah segar', benefit: 'Tinggi serat, rendah kalori, kaya vitamin dan mineral', emoji: '🥗' },
        { food: 'Protein tanpa lemak (dada ayam, ikan)', benefit: 'Membangun massa otot tanpa lemak berlebih', emoji: '🐟' },
        { food: 'Karbohidrat kompleks (oat, nasi merah)', benefit: 'Energi stabil dan rasa kenyang lebih lama', emoji: '🌾' },
        { food: 'Batasi gula & camilan manis', benefit: 'Mencegah asupan kalori kosong yang tidak bergizi', emoji: '🚫' },
      ],
      actionTitle: 'Tips untuk Keseimbangan Berat Badan:',
      actionItems: [
        'Kurangi minuman manis dan camilan tinggi gula',
        'Dorong aktivitas fisik bermain aktif minimal 60 menit/hari',
        'Perhatikan ukuran porsi, jangan memaksa anak makan berlebih',
        'Konsultasikan ke dokter atau ahli gizi untuk panduan spesifik',
        'Pantau berat badan setiap bulan',
      ],
    };
  }

  // Normal / Tinggi
  return {
    severity: 'good',
    title: `${name} Tumbuh dengan Baik!`,
    message: `Luar biasa! Hasil pengukuran menunjukkan pertumbuhan ${name} berada dalam batas normal sesuai standar WHO. Pertahankan pola asuh gizi yang sudah baik ini!`,
    detail: `Status gizi yang baik di usia ini adalah fondasi terbaik untuk kecerdasan dan kesehatan jangka panjang. Tetap pantau pertumbuhan secara rutin setiap bulan agar tetap on-track.`,
    nutritionTips: tips,
    actionTitle: 'Pertahankan dengan Tips Berikut:',
    actionItems: [
      'Lanjutkan pola makan 3 kali makan utama + 2 snack bergizi',
      'Variasikan makanan setiap hari agar tidak bosan dan gizi lengkap',
      'Tetap rutin ke Posyandu untuk pemantauan pertumbuhan',
      'Dorong aktivitas fisik bermain aktif sesuai usia',
      'Jadwalkan pengukuran rutin setiap bulan',
    ],
  };
}

const severityConfig = {
  critical: {
    gradient: 'from-red-500 to-rose-600',
    bg: 'bg-red-50',
    border: 'border-red-200',
    badge: 'bg-red-100 text-red-700 border-red-200',
    iconBg: 'bg-red-100',
    actionBg: 'bg-red-50 border-red-200',
    actionText: 'text-red-800',
    dot: 'bg-red-400',
    waBtn: 'bg-red-600 hover:bg-red-700',
    label: 'Perlu Tindakan Segera',
    icon: ShieldAlert,
    iconColor: 'text-red-500',
  },
  warning: {
    gradient: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    badge: 'bg-amber-100 text-amber-700 border-amber-200',
    iconBg: 'bg-amber-100',
    actionBg: 'bg-amber-50 border-amber-200',
    actionText: 'text-amber-800',
    dot: 'bg-amber-400',
    waBtn: 'bg-amber-600 hover:bg-amber-700',
    label: 'Perlu Perhatian',
    icon: AlertCircle,
    iconColor: 'text-amber-500',
  },
  good: {
    gradient: 'from-emerald-500 to-teal-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    badge: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    iconBg: 'bg-emerald-100',
    actionBg: 'bg-emerald-50 border-emerald-200',
    actionText: 'text-emerald-800',
    dot: 'bg-emerald-400',
    waBtn: 'bg-emerald-600 hover:bg-emerald-700',
    label: 'Status Baik',
    icon: CheckCircle,
    iconColor: 'text-emerald-500',
  },
};

export const AIResponseCard: React.FC<AIResponseCardProps> = ({
  stuntingStatus,
  weightStatus,
  ageMonths,
  gender,
  childName,
  midwifePhone,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(false);
    setIsExpanded(false);
    const timer = setTimeout(() => setIsVisible(true), 80);
    return () => clearTimeout(timer);
  }, [stuntingStatus, weightStatus]);

  if (!stuntingStatus && !weightStatus) return null;

  const response = generateAIResponse(stuntingStatus, weightStatus, ageMonths, childName || '', gender);
  const config = severityConfig[response.severity];
  const IconComponent = config.icon;

  const waMessage = encodeURIComponent(
    `Halo, saya ingin konsultasi mengenai tumbuh kembang anak saya. Hasil pemantauan:\n` +
    `• Status Tinggi (HAZ): ${stuntingStatus || '-'}\n` +
    `• Status Berat (WAZ): ${weightStatus || '-'}\n` +
    `• Usia: ${Math.floor(ageMonths)} bulan\n\n` +
    `Mohon arahannya 🙏`
  );
  const waUrl = midwifePhone
    ? `https://wa.me/${midwifePhone.replace(/\D/g, '')}?text=${waMessage}`
    : `https://wa.me/?text=${waMessage}`;

  return (
    <div
      className={`rounded-2xl border shadow-sm overflow-hidden ${config.bg} ${config.border}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(16px)',
        transition: 'opacity 0.4s ease, transform 0.4s ease',
      }}
    >
      {/* Gradient top bar */}
      <div className={`h-1 w-full bg-gradient-to-r ${config.gradient}`} />

      {/* Card Header */}
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-3 mb-3">
          <div className={`w-9 h-9 rounded-xl ${config.iconBg} flex items-center justify-center shrink-0 mt-0.5`}>
            <IconComponent className={`w-5 h-5 ${config.iconColor}`} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${config.badge} opacity-70`}>
                {config.label}
              </span>
            </div>
            <h3 className="text-sm font-bold text-slate-800 leading-snug">{response.title}</h3>
          </div>
        </div>

        {/* Main message */}
        <p className="text-xs text-slate-700 leading-relaxed mb-3">{response.message}</p>

        {/* Toggle */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 hover:text-slate-700 transition-colors"
        >
          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          {isExpanded ? 'Sembunyikan detail' : 'Lihat rekomendasi lengkap'}
        </button>
      </div>

      {/* Expandable section */}
      {isExpanded && (
        <div className="px-4 sm:px-5 pb-4 sm:pb-5 space-y-4 border-t border-slate-200/60 pt-4">

          {/* Detail */}
          <p className="text-xs text-slate-600 leading-relaxed">{response.detail}</p>

          {/* Nutrition tips */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <Utensils className="w-3.5 h-3.5 text-slate-500" />
              <p className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                Rekomendasi Nutrisi ({getAgeGroup(ageMonths)})
              </p>
            </div>
            <div className="space-y-2">
              {response.nutritionTips.map((tip, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-2.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                  <span className="text-lg shrink-0 mt-0.5">{tip.emoji}</span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-800">{tip.food}</p>
                    <p className="text-[11px] text-slate-500 leading-snug mt-0.5">{tip.benefit}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action items */}
          <div className={`p-3.5 rounded-xl border ${config.actionBg}`}>
            <div className="flex items-center gap-2 mb-2">
              <Heart className={`w-3.5 h-3.5 ${config.actionText}`} />
              <p className={`text-[11px] font-bold uppercase tracking-wider ${config.actionText}`}>
                {response.actionTitle}
              </p>
            </div>
            <ul className="space-y-1.5">
              {response.actionItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                  <span className={`w-1.5 h-1.5 rounded-full ${config.dot} mt-1.5 shrink-0`} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* WhatsApp button */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl text-white font-bold text-sm transition-all shadow-md ${config.waBtn}`}
          >
            <MessageCircle className="w-4 h-4" />
            Hubungi Bidan / Nakes via WhatsApp
          </a>

          {/* Disclaimer */}
          <p className="text-[10px] text-slate-400 text-center leading-relaxed">
            * Analisis ini bersifat informatif berdasarkan standar WHO dan bukan pengganti konsultasi medis profesional.
          </p>
        </div>
      )}
    </div>
  );
};
