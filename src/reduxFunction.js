import { createSlice } from "@reduxjs/toolkit";



const initialState={

    data:[],
    editIndex:null
}

const createTodo=createSlice({

    name:"todo",
    initialState,
    reducers:{

        todoAdd:(state,action)=>{
            state.data.push(action.payload)

        },
        todoEdit:(state,action)=>{
            state.editIndex=action.payload

        },
        todoSave:(state,action)=>{

            state.data[state.editIndex]=action.payload;
            state.editIndex = null;

        },
todoDelete:(state,action)=>{
    state.data=state.data.filter((item,index)=>index!==action.payload)


},
todoDeleteAll:(state,action)=>{

const{id,filedd}=action.payload

state.data=state.data.map((item,index)=>index===id?{...item,[filedd]:""}:item)
}

    }
})

export const {todoAdd,todoEdit,todoDelete,todoDeleteAll,todoSave}=createTodo.actions;

export default createTodo.reducer;