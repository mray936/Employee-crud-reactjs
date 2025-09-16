import { useEffect, useState } from 'react';
import './App.css';
import { EmployeeData } from './EmployeeData';

function App() {
const [data, setData] = useState([])
const [id, setId] = useState(0)
const [firstname, setFirstname] = useState("")
const [lastname, setLastname] = useState("")
const [age, setAge] = useState("")
const [isUpdate, setIsUpdate] = useState(false)


useEffect(()=>{
  setData(EmployeeData)
},[])

const handleEdit =(id) => {
  // alert(id)
  const idToBeUpdated = data.filter((item=>item.id ===id))
  if(idToBeUpdated !==undefined){
    setIsUpdate(true)
    setId(idToBeUpdated[0].id)
    setFirstname(idToBeUpdated[0].firstname)
    setLastname(idToBeUpdated[0].lastname)
    setAge(idToBeUpdated[0].age)
  }
}



const handleDelete =(id) => {
  // alert(id)
  if(id>0){
    if(window.confirm("Are you sure you want to delete this record?")){

    const newData = data.filter((item)=>item.id !==id)
    setData(newData)
  }
}
}

const handleSave =(e) => {
  // alert("Save")
  e.preventDefault();
  const dt = [...data];
  const newObject = {
    // id:EmployeeData.length + 1,
    id:data.length > 0 ? data[data.length - 1].id + 1 : 1,
    firstname:firstname,
    lastname:lastname,
    age:age
  }

  dt.push(newObject);
  setData(dt);
  handleClear();
}


const handleUpdate =() => {
  const index = data.map((item)=>{return item.id}).indexOf(id)
  const dt =[...data];
  dt[index].firstname = firstname;
  dt[index].lastname = lastname;
  dt[index].age = age;

  setData(dt);
  handleClear();

}

const handleClear=() => {
  // alert("Clear")
  setId(0)
    setFirstname('')
    setLastname('')
    setAge('')
    setIsUpdate(false)
}

  return (
    <div className='App'>

      <div className='flex justify-center items-center gap-2 mt-5'>
        <div className=''>
        <label>Firstname: </label>
        <input className='border rounded p-1' type="text" name='firstname' placeholder='Enter your Firstname' onChange={(e)=>setFirstname(e.target.value)} value={firstname} />
        </div>
        <div>
        <label>Lastname: </label>
        <input className='border rounded p-1' type="text" name='lastname' placeholder='Enter your Lastname' onChange={(e)=>setLastname(e.target.value)} value={lastname}/>
        </div>
        <div>
        <label>Age: </label>
        <input className='border rounded p-1' type="text" name='age' placeholder='Enter your Age'onChange={(e)=>setAge(e.target.value)} value={age} />
        </div>
        <div>
          {!isUpdate?  <button  className='bg-blue-600 p-2 rounded text-white' onClick={(e)=>handleSave(e)}>Save</button> : <button  className='bg-blue-600 p-2 rounded text-white'onClick={()=>handleUpdate()}>Update</button>}
        {/* // <button  className='bg-blue-600 p-2 rounded text-white' onClick={()=>handleSave()}>Save</button>&nbsp; &nbsp;
        // <button  className='bg-blue-600 p-2 rounded text-white'onClick={()=>handleUpdate()}>Update</button>&nbsp; &nbsp; */}
        <button  className='bg-red-600 p-2 rounded text-white' onClick={()=>handleClear()}>Clear</button>

        </div>
      </div>
      <div className="flex w-screen p-4 justify-center items-center">
      <table className='w-full  table-auto border-collapse border border-gray-200  shadow-lg rounded-lg '>
        <thead className='bg-gray-100'>
          <tr className='text-2xl font-medium text-center '>
            <td  className="border border-gray-400 px-4 py-2">Sr.no</td>
            <td  className="border border-gray-400 px-4 py-2">Id</td>
            <td  className="border border-gray-400 px-4 py-2">Firstname</td>
            <td  className="border border-gray-400 px-4 py-2">Lastname</td>
            <td  className="border border-gray-400 px-4 py-2">Age</td>
            <td  className="border border-gray-400 px-4 py-2">Actions</td>
          </tr>
        </thead>
        <tbody>
          {
            data.map((item, index)=>{
              return(
                <tr className='text-sm hover:bg-gray-100 text-center' key={index}>
                  <td  className="border border-gray-400 px-4 py-2">{index+1}</td>
                  <td  className="border border-gray-400 px-4 py-2">{item.id}</td>
                  <td  className="border border-gray-400 px-4 py-2">{item.firstname}</td>
                  <td  className="border border-gray-400 px-4 py-2">{item.lastname}</td>
                  <td  className="border border-gray-400 px-4 py-2">{item.age}</td>
                  <td>
                    <button onClick={()=>handleEdit(item.id)} className='bg-blue-600 p-2 rounded text-white'>Edit</button>&nbsp; &nbsp;
                    <button onClick={()=>handleDelete(item.id)} className='bg-red-600 p-2 rounded text-white'>Delete</button>
                  </td>
                </tr>
              )
            })
          }
        </tbody>
      </table>
    
    </div>
    </div>
   
  );
}

export default App;
