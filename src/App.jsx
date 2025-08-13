import { useState } from 'react'
import './App.css'
import './components/styledText'
import Paragrafo from './components/styledText'
import Button from './components/button/alertButton'

function App() {

  return (
    <>
      <Paragrafo/>

      <Button label='Mostrar Alerta'/>
    </>
  )
}

export default App
