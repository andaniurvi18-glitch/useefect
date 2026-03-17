import React, { useState } from 'react'

const Apifetch = () => {

const [Data1, setData1] = useState([]);

    // method 1:
    const method1= async ()=>{
      try{
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await res.json();
        setData1(data);
      } catch(e){
        console.error(e);
      }
    };


    //method 2:

    //method 3:
  return (
   <>
   <section className='flex flex-wrap flex-col p-6 '>
<h1 className=' text-6xl text-center  font-bold'>Api fetch mathods</h1>

   <div className=' w-full h-1/2 border-dotted my-5  border-red-600 border-2'>
    <h1 className='text-center text-3xl font-semibold p-4  flex-col justify-center items-center rounded-md flex'> method 1: fetch,then,then, catch</h1>
   <div className='bg-black text-white p-3 rounded-md w-full h-96 overflow-auto'>
       {Data1.length === 0 ? (
         <p className='text-gray-400 text-center mt-4'>Click button to fetch data</p>
       ) : (
        Data1.map((user)=>(
         <div key={user.id} className='border-b border-gray-700 py-2'>
           <p className='font-bold'>{user.name}</p>
           <p className='text-sm text-gray-400'>{user.email}</p>
         </div>                               
        ))
       )}
   </div>
    <button className=' bg-black rounded-2xl px-4 py-3 w-36 focus:scale-95 text-white font-bold p-4 rotate-md m-3 flex-col justify-center items-center gap-y-4 mx-auto flex' onClick={method1}>Get Data</button>
   </div>
   {/* method2*/}

   <div className=' w-full h-1/2 border-dotted my-5  border-red-600 border-2'>
    <h1 className='text-center text-3xl font-semibold p-4  flex-col justify-center items-center rounded-md flex'> method 1: fetch,then,then, catch</h1>
   <div className='bg-black text-white p-3 rounded-md w-full h-96 overflow-auto'></div>

    <h1>method 3: axios (async,awit)</h1>
   </div>

   </section>
   </>
  )
}

export default Apifetch
