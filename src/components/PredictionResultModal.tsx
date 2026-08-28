import React, { useState } from 'react';
import {
  X,
  Sparkles,
  TrendingUp,
  Ruler,
  Scale,
  Calendar,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  CheckCircle,
  AlertTriangle,
  ShieldAlert,
  Info,
  Utensils,
  Heart
} from 'lucide-react';
import { PredictionResponse, Gender, ModelMetrics } from '../types';

interface PredictionResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  predictions: PredictionResponse | null;
  childName?: string;
  gender?: Gender;
  midwifePhone?: string;
}

export const PredictionResultModal: React.FC<PredictionResultModalProps> = ({
  isOpen,
  onClose,
  predictions,
  childName,
  gender = 'L',
  midwifePhone,
}) => {
  const [showTechnicalDetails, setShowTechnicalDetails] = useState(false);

  if (!isOpen || !predictions || !predictions.prediction || predictions.prediction.length === 0) {
    return null;
  }

  const name = childName || 'Si Kecil';
  const predictionList = predictions.prediction;
  const lastPredictionPoint = predictionList[predictionList.length - 1];
  const firstPredictionPoint = predictionList[0];

  const predictedHeight = lastPredictionPoint?.height?.value;
  const predictedHeightStatus = lastPredictionPoint?.height?.status || 'Normal';
  const predictedWeight = lastPredictionPoint?.weight?.value;
  const predictedWeightStatus = lastPredictionPoint?.weight?.status;

  const targetAgeMonths = lastPredictionPoint?.age ? Math.round(lastPredictionPoint.age) : 0;
  const horizonMonths = predictionList.length;

  // Determine severity based on future predicted height/weight
  const isSevere = predictedHeightStatus === 'Sangat Pendek' || predictedWeightStatus === 'Sangat Kurang';
  const isWarning = predictedHeightStatus === 'Pendek' || predictedWeightStatus === 'Kurang' || predictedWeightStatus === 'Risiko Berat Badan Lebih';
  const isGood = !isSevere && !isWarning;

  const statusConfig = isSevere
    ? {
        badgeBg: 'bg-red-100 text-red-700 border-red-200',
        cardBg: 'bg-red-50/70 border-red-200',
        textColor: 'text-red-700',
        icon: <ShieldAlert className="w-5 h-5 text-red-500 shrink-0" />,
        headline: `Perlu Intervensi Segera untuk ${name}`,
        summary: `Proyeksi ${horizonMonths} bulan ke depan menunjukkan risiko ${predictedHeightStatus.toLowerCase()}. Diperlukan pemenuhan gizi intensif dan pendampingan bidan/nakes sekarang untuk mencegah ketertinggalan permanen.`,
      }
    : isWarning
    ? {
        badgeBg: 'bg-amber-100 text-amber-700 border-amber-200',
        cardBg: 'bg-amber-50/70 border-amber-200',
        textColor: 'text-amber-800',
        icon: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />,
        headline: `Potensi Perlambatan Tumbuh Kembang`,
        summary: `Proyeksi menunjukkan pertumbuhan ${name} mendekati batas bawah. Ini adalah peluang emas untuk mengejar pertumbuhan dengan meningkatkan asupan protein hewani dan kalori bergizi.`,
      }
    : {
        badgeBg: 'bg-emerald-100 text-emerald-700 border-emerald-200',
        cardBg: 'bg-emerald-50/70 border-emerald-200',
        textColor: 'text-emerald-800',
        icon: <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />,
        headline: `Tren Pertumbuhan Sangat Positif!`,
        summary: `Berdasarkan riwayat pengukuran, ${name} diproyeksikan tetap tumbuh optimal dalam ${horizonMonths} bulan ke depan. Pertahankan pola asuh dan nutrisi saat ini!`,
      };

  // WhatsApp Message formulation
  const waText = encodeURIComponent(
    `Halo Bidan/Petugas Kesehatan, saya ingin konsultasi mengenai hasil Prediksi Pertumbuhan AI untuk anak saya (${name}):\n\n` +
    `📊 Hasil Proyeksi ${horizonMonths} Bulan ke Depan (Usia ~${targetAgeMonths} bln):\n` +
    `• Prediksi Tinggi: ${predictedHeight ? `${predictedHeight.toFixed(1)} cm` : '-'} (${predictedHeightStatus})\n` +
    (predictedWeight ? `• Prediksi Berat: ${predictedWeight.toFixed(1)} kg (${predictedWeightStatus || 'Normal'})\n` : '') +
    `• Model Engine: ${predictions.selected_model || 'AI Model'}\n\n` +
    `Mohon saran dan panduannya. Terima kasih! 🙏`
  );

  const waUrl = midwifePhone
    ? `https://wa.me/${midwifePhone.replace(/\D/g, '')}?text=${waText}`
    : `https://wa.me/?text=${waText}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-gradient-to-r from-indigo-50/80 via-purple-50/40 to-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-600/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-slate-850 text-base">Hasil Prediksi Pertumbuhan AI</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                  {predictions.selected_model || 'AI Model'}
                </span>
              </div>
              <p className="text-xs text-slate-500">Proyeksi pertumbuhan {name} untuk {horizonMonths} bulan ke depan</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1 text-slate-800">
          
          {/* Main Status & Empathetic Message Banner */}
          <div className={`p-4 rounded-2xl border ${statusConfig.cardBg} space-y-2`}>
            <div className="flex items-center gap-2">
              {statusConfig.icon}
              <h4 className={`font-bold text-sm ${statusConfig.textColor}`}>{statusConfig.headline}</h4>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed pl-7">{statusConfig.summary}</p>
          </div>

          {/* Forecast Metric Cards */}
          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-indigo-600" />
              Proyeksi Pada Usia {targetAgeMonths} Bulan ({horizonMonths} Bulan ke Depan)
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Height Prediction Card */}
              {predictedHeight && (
                <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
                      <Ruler className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-500 uppercase">Prediksi Tinggi</p>
                      <p className="text-lg font-extrabold text-slate-850">{predictedHeight.toFixed(1)} cm</p>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-xl text-xs font-bold border ${
                    predictedHeightStatus === 'Normal' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200'
                  }`}>
                    {predictedHeightStatus}
                  </span>
                </div>
              )}

              {/* Weight Prediction Card */}
              {predictedWeight && (
                <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                      <Scale className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-500 uppercase">Prediksi Berat</p>
                      <p className="text-lg font-extrabold text-slate-850">{predictedWeight.toFixed(1)} kg</p>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-xl text-xs font-bold border ${
                    predictedWeightStatus === 'Normal' || !predictedWeightStatus ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                  }`}>
                    {predictedWeightStatus || 'Normal'}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Action Recommendations */}
          <div className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-slate-800">
              <Utensils className="w-4 h-4 text-indigo-600" />
              <h5 className="text-xs font-bold uppercase tracking-wider">Rekomendasi Tindakan</h5>
            </div>
            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                <span><strong>Nutrisi Padat Gizi:</strong> Utamakan protein hewani (telur, ikan kembung/salmon, daging ayam/sapi) setiap kali makan.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                <span><strong>Pantau Berkala:</strong> Lakukan penimbangan dan pengukuran tinggi badan setiap 1 bulan sekali di Posyandu.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                <span><strong>Konsultasikan Hasil:</strong> Tunjukkan kurva prediksi ini ke Bidan Posyandu untuk evaluasi program gizi anak.</span>
              </li>
            </ul>
          </div>

          {/* Collapsible Model Details */}
          <div className="border border-slate-200 rounded-2xl overflow-hidden">
            <button
              type="button"
              onClick={() => setShowTechnicalDetails(!showTechnicalDetails)}
              className="w-full px-4 py-3 bg-slate-50 hover:bg-slate-100 text-left flex items-center justify-between text-xs font-bold text-slate-700 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-slate-500" />
                <span>Detail Evaluasi & Akurasi Model AI ({predictions.selected_model})</span>
              </div>
              {showTechnicalDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {showTechnicalDetails && (
              <div className="p-4 space-y-3 bg-white text-xs">
                {predictions.description && (
                  <p className="text-slate-600 leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    {predictions.description}
                  </p>
                )}

                {predictions.metrics && Object.keys(predictions.metrics).length > 0 && (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-[11px]">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-500 font-bold">
                          <th className="py-1.5 px-2">Model</th>
                          <th className="py-1.5 px-2 text-center">R² Score</th>
                          <th className="py-1.5 px-2 text-center">MAE</th>
                          <th className="py-1.5 px-2 text-center">RMSE</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(Object.entries(predictions.metrics) as [string, ModelMetrics][]).map(([modelName, metric]) => {
                          const isSelected = modelName === predictions.selected_model;
                          return (
                            <tr
                              key={modelName}
                              className={`border-b border-slate-100 ${isSelected ? 'bg-indigo-50 font-bold text-indigo-900' : 'text-slate-600'}`}
                            >
                              <td className="py-1.5 px-2 flex items-center gap-1.5">
                                {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span>}
                                {modelName}
                              </td>
                              <td className="py-1.5 px-2 text-center">{metric.r2?.toFixed(4) ?? '-'}</td>
                              <td className="py-1.5 px-2 text-center">{metric.mae?.toFixed(2) ?? '-'}</td>
                              <td className="py-1.5 px-2 text-center">{metric.rmse?.toFixed(2) ?? '-'}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
                <div className="flex justify-between text-[10px] text-slate-400 pt-1">
                  <span>Data historis: {predictions.n_history} titik pengukuran</span>
                  <span>Versi engine: {predictions.version || 'v3'}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-md shadow-emerald-600/10 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Konsultasi Hasil ke Bidan (WhatsApp)
          </a>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 border border-slate-200 text-slate-600 hover:bg-slate-100 font-bold rounded-xl text-xs transition-colors"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
export default PredictionResultModal;
