import { configureStore } from "@reduxjs/toolkit"
import todoReducer  from "./reduxFunction"
export const store=configureStore({

reducer:{

    todo:todoReducer

}
})