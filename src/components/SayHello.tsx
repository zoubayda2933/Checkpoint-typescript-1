import { useState } from "react"

type Props= {
    name:String,
    age?:number | undefined,
    logged:boolean
}


const SayHello = ({name,age,logged}:Props) => {
   const [counter ,Setcounter]=useState<number>(0)
  return (
    <div>
        <h1>
            hello {logged? name:"please sign in"}
        </h1>
        <p style={{fontSize:"50px"}}>my age is {age}</p>
        <p style={{fontSize:"50px"}}>counter={counter}</p>

        <button onClick={()=>Setcounter(counter+1)}>plus +1</button>
    </div>
  )
}

export default SayHello