import { Measurement } from '../types';

export interface MeasurementAnomalyWarning {
  field: 'height' | 'weight' | 'headCircumference';
  type: 'height_drop' | 'head_drop' | 'drastic_weight_drop' | 'drastic_weight_gain';
  title: string;
  message: string;
}

/**
 * Checks for abnormal growth data input compared to the previous measurement.
 * E.g., height dropping, head circumference dropping, or drastic weight fluctuations.
 */
export function checkMeasurementAnomalies(
  newHeight: number,
  newWeight: number,
  newHeadCirc: number | undefined,
  latestMeasurement?: Measurement | null
): MeasurementAnomalyWarning[] {
  if (!latestMeasurement) return [];

  const warnings: MeasurementAnomalyWarning[] = [];

  // 1. Penurunan Tinggi Badan (Height drop)
  if (newHeight < latestMeasurement.height) {
    warnings.push({
      field: 'height',
      type: 'height_drop',
      title: 'Penurunan Tinggi Badan',
      message: `Tinggi baru (${newHeight} cm) lebih kecil dari catatan sebelumnya (${latestMeasurement.height} cm). Panjang/tinggi anak umumnya tidak berkurang.`
    });
  }

  // 2. Penurunan Lingkar Kepala (Head circumference drop)
  if (
    newHeadCirc !== undefined &&
    latestMeasurement.headCircumference !== undefined &&
    newHeadCirc < latestMeasurement.headCircumference
  ) {
    warnings.push({
      field: 'headCircumference',
      type: 'head_drop',
      title: 'Penurunan Lingkar Kepala',
      message: `Lingkar kepala baru (${newHeadCirc} cm) lebih kecil dari catatan sebelumnya (${latestMeasurement.headCircumference} cm).`
    });
  }

  // 3. Fluktuasi Berat Badan Ekstrem (> 30% penurunan atau > 60% kenaikan drastis)
  if (newWeight < latestMeasurement.weight * 0.7) {
    warnings.push({
      field: 'weight',
      type: 'drastic_weight_drop',
      title: 'Penurunan Berat Badan Ekstrem',
      message: `Berat badan baru (${newWeight} kg) turun drastis (>30%) dari catatan sebelumnya (${latestMeasurement.weight} kg).`
    });
  } else if (newWeight > latestMeasurement.weight * 1.6) {
    warnings.push({
      field: 'weight',
      type: 'drastic_weight_gain',
      title: 'Kenaikan Berat Badan Ekstrem',
      message: `Berat badan baru (${newWeight} kg) melonjak drastis (>60%) dari catatan sebelumnya (${latestMeasurement.weight} kg).`
    });
  }

  return warnings;
}
