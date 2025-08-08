import React, { useState } from "react";
import './paragrafo.css'

function Paragrafo(props) {
    const textoOriginal = "Olá React";
    const textoMaiusculo = textoOriginal.toUpperCase();
    const textoColor = 'red';


    return (
        <div>
            <p style={{ color: textoColor }}>{textoMaiusculo}</p>
        </div>
    )
}

export default Paragrafo