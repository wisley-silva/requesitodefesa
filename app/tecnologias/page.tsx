'use client'

import TecnologiaCard from "@/components/TecnologiaCard/TecnologiaCard"
import tecnologias from '@/data/tecnologias.json'
import Link from "next/link"
import { useEffect, useState } from "react"


export default function TecnologiasPage() {

  // Gestão de Estados
  const [gosto, setGosto]= useState(()=>{

    const gostoStored = localStorage.getItem('gosto')
    return gostoStored ? Number(gostoStored) : 0 
  })

  // Event Handlers

  function aumentarGosto(){
    setGosto(gosto+1)
  }

  // Efeitos

  useEffect(()=>{
    console.log("Bem-vindo",)
  },[])


  useEffect(()=>{
    console.log("Gosto foi atualuzado:",gosto)
    localStorage.setItem('gosto',`${gosto}`)
  },[gosto])

  // Renderização de Código
  return (
    <>
        <h2>Página Tecnologias</h2>

        <p>Nesta aplicação utilizamos várias tecnologias</p>

        {tecnologias.map((tecnologia, index) => (

          <Link href={`/tecnologias/${index}`}>
          <TecnologiaCard
            nome={tecnologia.nome}
            criador={tecnologia.criador}
            ano={tecnologia.ano}
        />
          </Link>  
        ))}

        <p>O quanto gosto destas tecnologias: {gosto}</p>

        <button 
          className="bg-green-500 hover:bg-green-600 active:bg-green-700 rounded-2xl p-2" 
          onClick= {aumentarGosto}
        >
          Gosto ainda mais!
        </button>
        

    </>
  )
}
