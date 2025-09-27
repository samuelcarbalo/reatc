import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// const root = createRoot(document.getElementById('root'))

// const Button = ({text}) => {
//     return (
//         <button>
//             {text}
//         </button>
//     )
// }
// root.render(
//     <React.Fragment>
//         <Button text="Click Me"/>
//         <Button text="Click Me 2"/>
//     </React.Fragment>

// )

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

