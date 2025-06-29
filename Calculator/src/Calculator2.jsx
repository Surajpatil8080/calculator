import TextField from '@mui/material/TextField';
import { useState } from 'react';



export default function Calculator2(){


    let [input,setInput]=useState("");


    let handleClick=(value)=>{
         setInput((pvel)=>pvel+value)
    }

    let calculateHandle=()=>{
        try {
            setInput(eval(input).toString());
        } catch (error) {
            setInput("Error")
        }
    }
    let Reset =()=>{
        setInput("");
    }
    let Remove=()=>{
        setInput((pvel)=>pvel.slice(0,-1))
    }


    return(
        <div className='w-[300px] mx-auto '>
        <h1 className='font-bold text-5xl mb-5'>Calculator</h1>
        <div className='border border-black p-5 '>
        <TextField 
             id="outlined-basic" 
             variant="outlined" 
                className='w-full'
                value={input}
             />
        <div className='w-full h-1 bg-black my-3'></div>
        <div className='grid grid-cols-4 grid-rows-4'>

        {["7","8","9","*","4","5","6","/","1","2","3","+",".","0","=","-"].map((item)=>(
            <button key={item}
              className='p-4 text-lg border border-black mt-2 mx-auto hover:bg-violet-600  hover:font-bold'

              onClick={()=>(item === "=" ? calculateHandle() : handleClick(item))}
            >
                {item}
            </button>
        ))}
        <button className=' ml-20 h-12 w-10 text-lg border border-black mt-5 mx-auto hover:bg-violet-600  hover:font-bold'  onClick={Reset}>Ac</button>
        <button className=' ml-20 h-12 w-10 text-lg border border-black mt-5 mx-auto hover:bg-violet-600  hover:font-bold'  onClick={Remove}>Del</button>
        </div>
        
        </div>

        </div>
    )
}