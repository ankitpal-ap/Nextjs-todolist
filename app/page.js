"use client"

import React,{useState} from 'react'

const Page = () => {
const [title, setTitle] = useState("")
const [desc, setDesc] = useState("")
const [mainTask, setMainTask] = useState([])
const submitHandler =(e) => {
  e.preventDefault()
  setMainTask([...mainTask, { title, desc}]);
  setTitle("")
  setDesc("")
  console.log(mainTask)
};
const delteHandler = (i)=>{
let copytask = [...mainTask]
copytask.splice(i,1)
setMainTask(copytask)
};
let renderTask = <h2>No task Available</h2>;
 if(mainTask.length>0){
renderTask = mainTask.map((t,i)=>{
return (
  <li key={i} className='items-center flex justify-between mb-5'>
    <div className='flex items-center justify-between  w-2/4'>
<h5 className='text-2xl font-semibold'>{t.title}</h5>
<h6 className='text-xl font-semibold'>{t.desc}</h6>
</div>
<button 
  onClick={()=>{
delteHandler(i)
  }}
   className='bg-red-600 text-white rounded-xl font-bold px-4 py-2'>Delete</button>
  </li>
);
});
};
  return (
      <>
      <h1 className='bg-black text-white p-5 text-2xl font-bold text-center'>My Todo List</h1>
      <form onSubmit={submitHandler}>
        <input type="text" 
        className="text-xl border-zinc-800 border-4 m-2 px-4 py-2 rounded-2xl"
        placeholder="Enter title here"
        value={title}
        onChange={(e) =>{
          setTitle(e.target.value)
        }}
        />
        <input type="text" 
        className="text-xl border-zinc-800 border-4 m-2 px-4 py-2 rounded-2xl"
        placeholder="Enter Description here"
        value={desc}
        onChange={(e)=>{
          setDesc(e.target.value)
        }}
        />
        <button className= " bg-black text-white px-4 py-3 font-bold text-xl border-2 rounded m-5">Add Task</button>
      </form>
     <hr />
     <div className='bg-blue-300 px-4 py-4'>
      <ul>
       {renderTask}
      </ul>
     </div>
      </>
    
  )
}

export default Page