import axios from "axios";

export const api = axios.create({
    baseURL:"https://valorant-api.com",
    timeout:1000,
    headers:{
        "Content-Type":"application/json"
    }
})