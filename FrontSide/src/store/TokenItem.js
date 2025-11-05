import { jwtDecode } from "jwt-decode";

export const TokenItem = () => {
  return localStorage.getItem("user");
};

export const decodeToken = (token) => {
  try {
    const decoded = jwtDecode(token);
    return decoded;
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
};
