import { useEffect, useState } from "react"
import { api } from "./services/api"


function App() {

  const [agente, setAgente] = useState([{}])

  useEffect(() => {
    const buscaAgente = async () => {
      try{
        const resp = await api.get("/v1/agents",{
        params:{
          language:"pt-BR",
          isPlayableCharacter:true
        }
      })

      setAgente(resp.data.data)
      }catch(error){
        console.log(error)
      }
      
    }
    buscaAgente()
  }, [])

  console.log(agente?.[0])

  return (
    <>
      <div className={"flex justify-center items-center h-dvh"} style={{background:`#${agente?.[1]?.backgroundGradientColors?.[0]}`}}>
        <img src={agente?.[1]?.background} alt="" className=" relative h-9/10"/>
        <img src={agente?.[1]?.bustPortrait} className="h-3/4 z-10 absolute object-contain drop-shadow-[0_0_60px_rgba(0,255,150,0.35)] " />
      </div>
    </>
  )
}

export default App
