import { useState } from 'react'
import { SmoothScroll } from './motion/SmoothScroll'
import { Preloader } from './components/Preloader'
import { Cursor } from './components/Cursor'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Manifesto } from './components/Manifesto'
import { Privacy } from './components/Privacy'
import { RouteScene } from './components/RouteScene'
import { Chapters } from './components/Chapters'
import { Marquee } from './components/Marquee'
import { Outro } from './components/Outro'
import { Page } from './components/Page'
import { Consent } from './components/Consent'
import { route } from './i18n'
import { subpages } from './subpages'

// The preloader greets once per visit, on the home page only.
const greet = route === '' && !sessionStorage.getItem('runr-seen')

export default function App() {
  const [ready, setReady] = useState(!greet)

  return (
    <SmoothScroll paused={!ready}>
      {greet && (
        <Preloader
          onDone={() => {
            sessionStorage.setItem('runr-seen', '1')
            setReady(true)
          }}
        />
      )}
      <Cursor />
      <Header ready={ready} intro={greet} />
      {route === '' ? (
        <main>
          <Hero ready={ready} />
          <Manifesto />
          <Privacy />
          <RouteScene />
          <Chapters />
          <Marquee />
          <Outro />
        </main>
      ) : (
        <Page page={route === null ? null : subpages[route]} />
      )}
      <Consent />
    </SmoothScroll>
  )
}
