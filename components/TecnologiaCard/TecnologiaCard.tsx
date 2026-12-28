interface TecnologiaProps {
    nome: string
    criador: string
    ano: number
}



export default function TecnologiaCard(props: TecnologiaProps) {
  return (
    <>
        <div className=" flex flex-col items-center bg-pink-500 hover:bg-pink-700 active:bg-pink-900 rounded-full p-3 m-2 text-white">
          <h2>{props.nome}</h2>
          <p>Criado por {props.criador} em {props.ano}</p>
          </div>
    </>
  )
}
