import { useState } from 'react'
import './App.css'
import './components/Paragrafo'
import Paragrafo from './components/Paragrafo'
import Button from './components/button/Button'

function App() {

  return (
    <>
      <Paragrafo/>

      <Button label='Mostrar Alerta'/>
    </>
  )
}

export default App
