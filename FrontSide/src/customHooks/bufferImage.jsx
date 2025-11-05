import { useEffect, useState } from "react";

function useArrayBufferToBase64(buffer) {
  const [base64String, setBase64String] = useState(null);

  useEffect(() => {
    let binary = "";
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    const base64 = window.btoa(binary);
    setBase64String(base64);
  }, [buffer]);

  return base64String;
}

export default useArrayBufferToBase64;
