import { ACCEPTED_EXTENSIONS, MAX_SIZE_MB } from '../config'

export default function About() {
  return (
    <>
      <div>
        <h1>About &amp; FAQ</h1>
        <p className="sub">What this tool does and how to read its results.</p>
      </div>

      <section className="card">
        <h2>About</h2>
        <p className="sub">
          Deepfake Voice Detector checks whether a voice recording is real or synthetic and
          identifies the likely type: text-to-speech (TTS), voice conversion or voice cloning.
          It is a Final Year Project (BSCS, NUML).
        </p>
      </section>

      <section className="card">
        <h2>FAQ</h2>
        <details>
          <summary>How reliable is the result?</summary>
          <p>
            Results are predictions with a confidence score, not proof. The heatmap shows where
            the model focused, but it does not explain why the audio is fake.
          </p>
        </details>
        <details>
          <summary>Which audio formats are supported?</summary>
          <p>
            {ACCEPTED_EXTENSIONS.join(', ').toUpperCase()}, up to {MAX_SIZE_MB} MB per file.
            This may change when the final model is integrated.
          </p>
        </details>
        <details>
          <summary>Is my audio stored?</summary>
          <p>
            In the current demo version, audio stays in your browser and is not uploaded.
            The final storage policy will be confirmed when the backend is added.
          </p>
        </details>
      </section>
    </>
  )
}