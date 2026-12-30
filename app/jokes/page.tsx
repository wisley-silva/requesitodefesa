'use client'

import {Joke} from '@/models/interfaces'
import { useEffect, useState } from 'react'
import useSWR from 'swr'
import Link from 'next/link'

// Função auxiliar
const fetcher = async (url: string) =>{
    const res=await fetch(url)

    if(!res.ok){
        throw new Error(`Erro: ${res.status}`)
    }

    return res.json()
}

export default function jokesPage() {

    //
    // Estados

    const [type, setType] = useState('')
    const [filteredJokes, setFilteredJokes] = useState<Joke[]>([])

    //Obter (fetch) dados
    const url = 'api/jokes' 
    const{data: jokes,error,isLoading}= useSWR<Joke[]>(url, fetcher)

    //
    // Obter (fetch) dados
    useEffect(()=>{

        if(!jokes) return
        setFilteredJokes(jokes.filter(joke=>joke.type===type))
    },[type])

    // Renderizacao

    if(error) return <p>{error.message}</p>
    if(isLoading) return <p>A descarregar dados</p>
    if(!filteredJokes) return <p>Não existem anedotas</p>

    return (
        <>
            
            <select 
                value={type}
                onChange={(e) => setType(e.target.value)}
                className='text-2xl p-2 m-2 font-bold bg-blue-400 rounded-xl'
            >

                <option value='programming'>Programming Jokes</option>
                <option value='general'>General Jokes</option>
            </select>

            {/* <button
                className='p-2 m-2 bg-blue-400 hover:bg-blue-500 active:bg-blue-700'
                onClick={()=>setType('programming')}
            >
                Programming Jokes
            </button>

            <button
                className='p-2 m-2 bg-blue-400 hover:bg-blue-500 active:bg-blue-700'
                onClick={()=>setType('general')}
            >
                General Jokes
            </button> */}

            {filteredJokes.map(joke => (
            <Link
                href={`jokes/${joke.id}`}
            >
                <div className='py-2 px-4 m-2 bg-yellow-500 rounded-2xl'>
                <p className="font-bold"> {joke.setup}</p>
                {/* <p> {joke.punchline}</p> */}
                </div>
            </Link>
            ))}
        </>
    )
}
