# Deepfake Voice Detector

A web application that analyzes a voice recording and checks whether it is real or AI-generated. The system also identifies the likely synthesis type: text-to-speech (TTS), voice conversion (VC) or voice cloning.

> **Status:** Work in progress. This is a Final Year Project (BSCS, NUML).

## Planned features

- User authentication (sign up, sign in, password reset)
- Audio upload and microphone recording
- Class prediction with confidence score
- Visual evidence (Mel spectrogram and Grad-CAM heatmap)
- Analysis history and downloadable PDF report
- Responsive layout with dark mode

## Tech stack

- React (Vite), React Router
- Firebase Authentication
- lucide-react (icons)
- jsPDF (PDF reports)

## Getting started

```bash
git clone https://github.com/nayaababdulkhaliq/deepfake-voice-detector.git
cd deepfake-voice-detector
npm install
cp .env.example .env   # then fill in your Firebase config values
npm run dev
```

## Roadmap

- [x] Project setup
- [x] Layout (header, sidebar, footer)
- [x] Analyze page (upload and audio player)
- [x] Result page (mock data)
- [x] Authentication
- [x] Landing, History and About pages
- [x] Settings page and dark mode
- [x] PDF report download
- [ ] Model integration

## Author

Nayaab, BSCS student at NUML, Rawalpindi
