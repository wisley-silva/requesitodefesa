'use client'

import {Joke} from '@/models/interfaces'
import useSWR from 'swr'

//
// Função auxiliar
const fetcher = async (url: string) =>{
    const res=await fetch(url)

    if(!res.ok){
        throw new Error(`Erro: ${res.status} ${res.statusText}`)
    }

    return res.json()
}

export default function jokesPage() {

    //
    //Obter (fetch) dados
    const url = 'https://official-joke-api.appspot.com/jokes/random/100' 

    const{data,error,isLoading}= useSWR<Joke[]>(url, fetcher)



    //
    // Renderizacao

    if(error) return <p>error.message</p>
    if(isLoading) return <p>A descarregar dados</p>
    if(!data) return <p>Não existem anedotas</p>

    return (
        <>
            <h2>Jokes!</h2>
            {data.map(joke => (
            <div className='py-2 px-4 m-2 bg-yellow-500 rounded-2xl'>
                <p className="font-bold"> {joke.setup}</p>
                <p> {joke.punchline}</p>
            <div/>
            ))}
        </>
    )
}
