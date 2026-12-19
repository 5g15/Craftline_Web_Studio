import { createRoot } from 'react-dom/client'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource-variable/inter/wght.css'
import 'lenis/dist/lenis.css'
import './styles/base.css'
import './styles/hero.css'
import './styles/why.css'
import './styles/showcase.css'
import './styles/process.css'
import './styles/proof.css'
import './styles/closing.css'
import App from './App'

createRoot(document.getElementById('root') as HTMLElement).render(<App />)
