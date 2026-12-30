export async function GET() {

    // Obter dados da API externa
     const url = 'https://official-joke-api.appspot.com/jokes/random/400'
     const res = await fetch(url)
     const data = await res.json()

     // Enviar os dados ao frontend
     return Response.json(data)
    
}