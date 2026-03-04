import { useState } from "react";
import type { LoginInputs, LoginResponse, RegisterInputs, RegisterResponse } from "../types/types";



const URL = "http://localhost:8080/api/auth/";

export async function postRegister(userRegister : RegisterInputs) : Promise<RegisterResponse>{

    const res  = await fetch(URL + "register", {
        method: "POST", 
        headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify(userRegister)
    })
    if(!res.ok){
        const errorText = await res.json(); 
        throw new Error(errorText.messages[0]);
    }
    const data = await res.json();
    return data;
}

export async function postLogin(userLogin : LoginInputs) : Promise<LoginResponse>{

    const res  = await fetch(URL + "login", {
        method: "POST", 
        headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify(userLogin)
    })
    if(!res.ok){
        const errorText = await res.json(); 
        throw new Error(errorText.messages[0]);
    }
    const data = await res.json();
    return data;
}
