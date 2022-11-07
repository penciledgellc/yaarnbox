import React, { useEffect, useState } from "react";

const Timer = ({duration}) =>{
const [counter,setCounter] = useState(duration)

useEffect(()=>{
    console.log("me innit")
if(counter > 0 && duration){
    setTimeout(()=> setCounter(counter - 1),1000)
}
})


    return (
        <>
<p>Seconds remaining: {counter}</p>
</>
    )
}

export default Timer;