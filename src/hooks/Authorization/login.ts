// import { useState } from 'react';
// import axios from 'axios';

// interface LoginRequestBody {
//     username: string;
//     password: string;
// }

// interface LoginResponse {
//     token: string;
// }

// interface UseLoginResult {
//     login: (username: string, password: string) => Promise<boolean>;
//     loading: boolean;
//     error: string | null;
// }

// const useLogin = (): UseLoginResult => {
//     const [loading, setLoading] = useState<boolean>(false);
//     const [error, setError] = useState<string | null>(null);
//     const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

//     const login = async (username: string, password: string): Promise<boolean> => {
//         setLoading(true);
//         setError(null);

//         try {
//             // Create the request body
//             const requestBody: LoginRequestBody = {
//                 username,
//                 password,
//             };

//             // Make the POST request to the login API
//             const response = await axios.post<LoginResponse>(
//                 `${apiBaseUrl}/api/v1/login`,
//                 requestBody
//             );

//             // Store the token in local storage
//             const token = response.data.toString();
//             localStorage.setItem('authToken', token);

//             // Login is successful
//             return true;
//         } catch (err) {
//             if (axios.isAxiosError(err)) {
//                 // Handle Axios error
//                 setError(err.response?.data?.message || 'An unknown error occurred');
//             } else {
//                 // Handle other types of errors
//                 setError('An unknown error occurred');
//             }

//             // Login failed
//             return false;
//         } finally {
//             setLoading(false);
//         }
//     };

//     return {
//         login,
//         loading,
//         error,
//     };
// };

// export default useLogin;
