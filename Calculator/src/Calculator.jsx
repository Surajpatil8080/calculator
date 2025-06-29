import Box from '@mui/material/Box';


import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { useState } from 'react';


export default function Calculator(){
    let [input,setInput]=useState("");

    let handleClick=(value)=>{
       setInput((pval)=>pval+value);
    }

    let calculateHandle = () => {
        try {
            setInput(eval(input).toString());
        } catch (error) {
            setInput("Error");
            
        }
    }
    let removeinput=()=>{
        setInput((pval)=> pval.slice(0,-1));
    }

    let clearInput=()=>{
        setInput("");
    }
    

 return(
    <div className='w-[250px] mx-auto my-auto '  >
        <h1 className='text-3xl font-bold pb-5 '>Calculator</h1>

       
    <CardContent className='border-2 border-black' >
    <TextField 
       id="input" 
       label="" 
       variant="outlined" 
        value={input}
       />
       <br/>
       <div className='w-full h-1 bg-black mt-2 m-0'></div>
    <div className=' grid grid-cols-4 grid-rows-4'>
        {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","=","+"].map((item)=>(
            <button 
            key={item}
            className='p-4 text-lg border border-black mt-2 mx-auto hover:bg-violet-600  hover:font-bold'
            onClick={()=>(item === "=" ? calculateHandle() : handleClick(item)) }
            >
            {item}

            </button>
        ))}
    </div>
       <button className='bg-blue-600 w-16 h-10 mt-5 hover:bg-blue-700 duration-200 rounded-xl hover:font-bold' onClick={clearInput}>AC</button>
       <button onClick={removeinput}>Del</button>
      
    </CardContent>
    
    
       </div> 
    
 )
}