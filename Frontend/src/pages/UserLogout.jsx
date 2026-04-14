
import axios from "axios";
import { useNavigate } from "react-router-dom";
function UserLogout(){

    const token=localStorage.getItem('token');
    const navigate=useNavigate();
    axios.get(`${import.meta.VITE_BASE_URL}/users/logout`,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    }).then((response)=>{
        if(response.status===200){
            localStorage.removeItem('token');
            navigate('/user-login');
        }
    })
    return(
        <>
        </>
    )
}

export default UserLogout;