// import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { jwtDecode } from 'jwt-decode';

// const useAuth = () => {
//     const [isAuthenticated, setIsAuthenticated] = useState(null);
//     const navigate = useNavigate();

//     useEffect(() => {
//         // Function to check token and update authentication state
//         const checkAuth = () => {
//             const token = localStorage.getItem('authToken');
//             if (token) {
//                 try {
//                     // Decode the token to inspect its payload
//                     const decodedToken = jwtDecode<{ exp: number }>(token);

//                     // Get the current time in seconds
//                     const currentTime = Math.floor(Date.now() / 1000);

//                     // Check if the token is expired
//                     if (decodedToken.exp > currentTime) {
//                         // The token is valid and not expired
//                         setIsAuthenticated(true);
//                         return;
//                     } else {
//                         console.log('Token has expired.');
//                     }
//                 } catch (error) {
//                     console.error('Invalid token:', error);
//                 }
//             }

//             // If no valid token is found, or the token is expired
//             setIsAuthenticated(false);
//         };

//         // Run the checkAuth function when the component mounts
//         checkAuth();

//         // Optional: clean up effect if necessary
//         return () => {
//             // Clean-up logic can be added here if needed
//         };
//     }, [navigate]);

//     return isAuthenticated;
// };

// export default useAuth;
