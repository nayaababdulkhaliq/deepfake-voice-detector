import { Link } from 'react-router-dom'
import { ShieldCheck, Fingerprint, Eye } from 'lucide-react'

const features = [
  { title: 'Real vs synthetic', text: 'Checks whether a voice recording is genuine or AI-generated.', Icon: ShieldCheck },
  { title: 'Synthesis type', text: 'Identifies the likely type: TTS, voice conversion or voice cloning.', Icon: Fingerprint },
  { title: 'Visual evidence', text: 'Shows a spectrogram and a heatmap of where the model focused.', Icon: Eye },
]

const steps = [
  { title: '1. Upload', text: 'Add a voice recording from your device.' },
  { title: '2. Analyze', text: 'The system processes the audio and classifies the voice.' },
  { title: '3. Review', text: 'See the predicted class, confidence and visual evidence.' },
]

export default function Landing() {
  return (
    <>
      <section className="card hero">
        <h1>Check whether a voice is real or AI-generated</h1>
        <p className="sub">
          Upload a recording and get a class prediction, a confidence score and visual evidence.
        </p>
        <div className="row">
          <Link className="btn" to="/signup">Get started</Link>
          <Link className="btn btn2" to="/signin">Sign in</Link>
        </div>
      </section>

      <div className="row">
        {features.map(({ title, text, Icon }) => (
          <section key={title} className="card col">
            <div className="fico"><Icon size={22} aria-hidden="true" /></div>
            <h2>{title}</h2>
            <p className="sub">{text}</p>
          </section>
        ))}
      </div>

      <section className="card">
        <h2>How it works</h2>
        <div className="row">
          {steps.map((s) => (
            <div key={s.title} className="col">
              <strong>{s.title}</strong>
              <p className="sub">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}