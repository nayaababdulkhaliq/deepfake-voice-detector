import { CLASS_LABELS } from '../config'

// MOCK implementation: returns random demo data.
// Replace the body of this function with the real API call once the model is ready.
export async function analyzeAudio(file) {
  await new Promise((resolve) => setTimeout(resolve, 2000))

  const classes = Object.keys(CLASS_LABELS)
  const predictedClass = classes[Math.floor(Math.random() * classes.length)]
  const confidence = 0.7 + Math.random() * 0.25

  const others = classes.filter((c) => c !== predictedClass)
  const weights = others.map(() => Math.random() + 0.1)
  const total = weights.reduce((a, b) => a + b, 0)

  const probabilities = { [predictedClass]: confidence }
  others.forEach((c, i) => {
    probabilities[c] = ((1 - confidence) * weights[i]) / total
  })

  return {
    fileName: file.name,
    predictedClass,
    confidence,
    probabilities,
    spectrogramUrl: null,
    heatmapUrl: null,
    isMock: true,
  }
}