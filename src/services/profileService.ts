import type { ProfileResponse, ProfileUpdateRequest } from "../types/profile";


const URL = "https://comeloco.onrender.com/api/";
export async function getProfile(token : string) : Promise<ProfileResponse> {
    const res  = await fetch(URL + "user/profile", {
        method: "GET", 
        headers: { 
            "Content-Type": "application/json" ,
            "Authorization": `Bearer ${token}`
        }, 
    })
    if(!res.ok){
        const errorText = await res.json(); 
        throw new Error(errorText.messages[0]);
    }
    const data = await res.json();
    return data;
}
export async function putUpdateProfile( infoProfileUpdate : ProfileUpdateRequest,token : string) : Promise<ProfileResponse> {
    const res  = await fetch(URL + "user/profile", {
        method: "PUT", 
        headers: { 
            "Content-Type": "application/json" ,
            "Authorization": `Bearer ${token}`
        }, 
        body: JSON.stringify(infoProfileUpdate)
    })
    if(!res.ok){
        const errorText = await res.json(); 
        throw new Error(errorText.messages[0]);
    }
    const data = await res.json();
    return data;
}
