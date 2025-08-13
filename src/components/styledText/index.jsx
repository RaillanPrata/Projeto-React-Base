import React, { useState } from "react";
import './index.css'

function Paragrafo(props) {
    const textoOriginal = "Olá React";
    const textoMaiusculo = textoOriginal.toUpperCase();
    const textoColor = 'red';


    return <p style={{ color: textoColor }}>{textoMaiusculo}</p>

}

export default Paragrafo