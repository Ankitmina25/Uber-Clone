import { Navigate } from "react-router-dom";
import { CaptainDataContext } from "../context/CaptainDataContext";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
function CaptainProtectWrapper({children}){
  const token = localStorage.getItem('token');
  const hasToken = Boolean(token);
  const { setCaptain } = useContext(CaptainDataContext);
  const [isLoading, setLoading] = useState(hasToken);
  const [isAuthorized, setIsAuthorized] = useState(hasToken);

  useEffect(() => {
    if (!hasToken) {
      return;
    }

    axios
      .get(`${import.meta.env.VITE_BASE_URL}/captain/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        if (response.status === 200) {
          setCaptain(response.data.captain);
        }
      })
      .catch((err) => {
        console.log(err);
        localStorage.removeItem('token');
        setIsAuthorized(false);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [hasToken, setCaptain, token]);

  if (!hasToken) {
    return <Navigate to='/captain-login' replace />;
  }

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthorized) {
    return <Navigate to='/captain-login' replace />;
  }

  return children;
}

export default CaptainProtectWrapper;