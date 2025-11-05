import { useState, useEffect } from "react";
import { decodeToken } from "@/store/TokenItem";

function useDecodedToken() {
  const [decodedToken, setDecodedToken] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("user");
    if (token) {
      const decoded = decodeToken(token);
      setDecodedToken(decoded);
    }
  }, []);

  return decodedToken;
}

export default useDecodedToken;
