import { jwtDecode } from 'jwt-decode';

// Function to check if the token is expired
const isTokenExpired = (token) => {
  if (!token) {
    // Token not provided
    return true;
  }

  try {
    const decodedToken = jwtDecode(token);

    // Check if the current time is past the token's expiration time
    const currentTime = Date.now() / 1000; // Convert to seconds
    return decodedToken.exp < currentTime;
  } catch (error) {
    // Token decoding failed
    return true;
  }
};

export default isTokenExpired;
