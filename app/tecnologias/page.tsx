import TecnologiaCard from "@/components/TecnologiaCard/TecnologiaCard"
import tecnologias from '@/data/tecnologias.json'

export default function TecnologiasPage() {
  return (
    <>
        <h2>Página Tecnologias</h2>

        <p>Nesta aplicação utilizamos várias tecnologias</p>

        {tecnologias.map((tecnologia) => (

            <TecnologiaCard
            nome={tecnologia.nome}
            criador={tecnologia.criador}
            ano={tecnologia.ano}
        />
        ))}
        

    </>
  )
}
