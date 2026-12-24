import type { Fit } from './products'

/** Body measurements in centimetres. */
export const sizeGuide: Record<Fit, { columns: string[]; rows: [string, ...number[]][]; tip: string }> = {
  women: {
    columns: ['Bust', 'Waist', 'Hip'],
    rows: [['XS', 80, 62, 88], ['S', 85, 67, 93], ['M', 90, 72, 98], ['L', 96, 78, 104], ['XL', 103, 85, 111]],
    tip: 'Measure the fullest part of your bust, keeping the tape level.',
  },
  men: {
    columns: ['Chest', 'Waist', 'Shoulder'],
    rows: [['S', 92, 78, 43], ['M', 98, 84, 45], ['L', 104, 90, 47], ['XL', 111, 97, 49], ['XXL', 118, 104, 51]],
    tip: 'Measure around the fullest part of your chest, just under the arms.',
  },
  shoes: {
    columns: ['Foot length'],
    rows: [['38', 24], ['39', 24.6], ['40', 25.3], ['41', 26], ['42', 26.6], ['43', 27.3], ['44', 28]],
    tip: 'Stand on paper, mark your heel and longest toe, then measure between the marks.',
  },
}

/** The first size whose main measurement is not smaller than the body. */
export function suggestSize(fit: Fit, cm: number): string | null {
  const { rows } = sizeGuide[fit]
  const smallest = rows[0]![1]!
  if (!(cm >= smallest * 0.85)) return null
  return rows.find((row) => cm <= row[1]!)?.[0] ?? null
}
