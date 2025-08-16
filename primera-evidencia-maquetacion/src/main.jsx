import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css';
//aca importo los componentes
import ComponenteUno from './component/ComponenteUno';
import ComponenteDos from './component/ComponenteDos';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='fondo'>
       <ComponenteUno/>
       <ComponenteDos/>
    </div>
  </StrictMode>,
)
