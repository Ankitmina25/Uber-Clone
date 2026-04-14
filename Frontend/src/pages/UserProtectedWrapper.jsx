import { Navigate } from "react-router-dom";

function UserProtectedWrapper({children}){
  const token = localStorage.getItem('token');
  
  if(!token){
    return <Navigate to='/user-login' replace />;
  }
  
  return children;
}

export default UserProtectedWrapper;