import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Userlogout = () => {
    const token = localStorage.getItem('token');
    const navigate = useNavigate();

    axios.get("http://localhost:5000/user/logout",{
        headers:{
            Authorization:`Bearer ${token}`
        }
    }).then((res)=>{
        if(res.status === 200){
            localStorage.removeItem('token');
            navigate('/login')
        }
    })

    return (
        <div></div>
      );
}

export default Userlogout;