import axios from "axios"
import { useEffect, useState } from "react"

function Crud(){
    const[frm,setfrm]=useState([])
    const[show,setshow]=useState([])
    const[edit,setedit]=useState([])
    function datainsert(e){
        const{name,value}=e.target
        setfrm({...frm,[name]:value})
    }
    function datasubmit(e){
        axios.post('http://localhost:3000/Practice',frm)
        .then(alert('data insert !!!!'))
    }
    useEffect((e)=>{
        axios.get('http://localhost:3000/Practice')
        .then((res)=>{
            setshow(res.data)
        })
    })

    function del(id){
       axios.delete(`http://localhost:3000/Practice/${id}`)
       .then(alert ("data deleted !!!"))
}

function editdata(e){
    const{name,value}=e.target
    setedit({...edit,[name]:value})

}
function finalsubmit(e){
    axios.put(`http://localhost:3000/Practice/${edit.id}`,edit)
    .then(alert ("data update succesfully !!!"))
}

    return(<>
    <h1>Insert Data Form </h1>
    <form action="" onSubmit={datasubmit}>
    Name: <input type="text" name="name" onChange={datainsert}/>
    Age: <input type="number" name="age" onChange={datainsert} />
    Contact: <input type="number" name="contact" onChange={datainsert} />
    City: <input type="text" name="city" onChange={datainsert} />
    <input type="submit" />

</form>

<table border='2px' >
    <tr>
        <th>ID</th>
        <th>NAME</th>
        <th>AGE</th>
        <th>Contact</th>
        <th>City</th>
        <th>DELETE</th>
        <th>EDIT</th>
    </tr>
    {
        show.map((e)=>{
            return(<>
            <tr>
                <td>{e.id}</td>
                <td>{e.name}</td>
                <td>{e.age}</td>
                <td>{e.contact}</td>
                <td>{e.city}</td>
                
                <td><button onClick={()=>del(e.id)}>Delete</button></td>
                <td><button onClick={()=> setedit(e)}>EDIT</button></td>
            </tr>

            </>)
        })
    }

</table>

<h1>Edit Form</h1>
<form action="" onSubmit={finalsubmit}>
Name: <input type="text" name="name" value={edit.name} onChange={editdata} />
Age: <input type="number" name="age" value={edit.age} onChange={editdata} />
Contact: <input type="number" name="contact" value={edit.contact} onChange={editdata} />
City: <input type="text" name="city" value={edit.city} onChange={editdata} />

<input type="submit" />
</form>


    </>)
}
export default Crud