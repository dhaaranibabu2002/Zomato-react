import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import  StoreContextProvider  from './Context/StoreContext.jsx'
// import { StoreContext } from "../../Context/StoreContext";

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <StoreContextProvider>
    <App />
  </StoreContextProvider>
  </BrowserRouter>
)
// export const StoreContextProvider = ({ children }) => {
//   return <div>{children}</div>
// }
// export default StoreContextProvider
