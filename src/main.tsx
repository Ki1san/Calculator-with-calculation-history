import * as ReactDOMClient from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const app = ReactDOMClient.createRoot(document.getElementById('app')!)
app.render(<App />)