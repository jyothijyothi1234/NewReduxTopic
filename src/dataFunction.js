import React,{useState} from "react";

import { todoAdd, todoEdit,todoDelete,todoDeleteAll,todoSave } from "./reduxFunction";
import { useDispatch, useSelector } from "react-redux";

function  DataShowing(){

    const[state,setState]=useState({
        name:"",
        email:"",
        password:""
    })

    const dispatch=useDispatch();
    const store=useSelector((state)=>state.todo.data)
    const editIndex = useSelector(state => state.todo.editIndex);


    const handler=(e)=>{

        const {name,value}=e.target
setState(prev=>({...prev,[name]:value}))
    }

    const add=()=>{
        dispatch(todoAdd(state))
      setState({
       name:"",
       email:"",
       password:""
      })
        }

        const deletedd=(index)=>{

            dispatch(todoDelete(index))
        }


        const deleteAll=(indexOf,field)=>{

dispatch(todoDeleteAll({id:indexOf,filedd:field}))

        }

        const edited=(item,index)=>{
            setState(item);  
            dispatch( todoEdit(index));

        }

        const saverr=()=>{

            if (editIndex !== null) {
                dispatch(todoSave(state));
              } else {
                dispatch(todoAdd(state));
              }
            
              setState({
                name: "",
                email: "",
                password: ""
              });        }
    return(

        <div>
<input    type="text"   name="name" value={state.name}   onChange={handler} />
<input    type="email"  name="email"  value={state.email}   onChange={handler}/>
<input   type="password" name="password" value={state.password}   onChange={handler} />
<button onClick={saverr}>
  {editIndex !== null ? "Save" : "Add"}
</button>


            {
                store.map((item,index)=>(

                    <div  key={index}>
                        <h1>{item.name}</h1>
                        <button  onClick={()=>deleteAll(index,"name")}>deleteAll</button>

                        <h1>{item.email}</h1>
                        <button  onClick={()=>deleteAll(index,"email")}>deleteAll</button>

                        <h1>{item.password}</h1>
                        <button  onClick={()=>deleteAll(index,"password")}>deleteAll</button>
                        <button  onClick={()=>edited(item,index)}>edit</button>

                        <button  onClick={()=>deletedd(index)}>delete</button>

                        </div>
                ))
            }
        </div>
    )
}

export default DataShowing;