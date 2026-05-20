import { useState } from 'react';
import axios from 'axios';

interface SignupRequestBody {
    username: string;
    password: string;
    email: string;
}

interface SignupResponse {
    // Define the expected properties from the API response
    success: boolean;
    message: string;
    // Add other response properties if needed
}

interface UseSignupResult {
    signup: (username: string, password: string, email: string) => Promise<void>;
    loading: boolean;
    error: string | null;
    success: boolean;
}

const useSignup = (jwtToken: string): UseSignupResult => {
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<boolean>(false);
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const signup = async (username: string, password: string, email: string): Promise<void> => {
        setLoading(true);
        setError(null);
        setSuccess(false);

        try {
            // Create the request body
            const requestBody: SignupRequestBody = {
                username,
                password,
                email,
            };

            // Set up the headers with the JWT token
            const headers = {
                Authorization: `Bearer ${jwtToken}`,
            };

            // Make the POST request to the signup API
            const response = await axios.post<SignupResponse>(
                `${apiBaseUrl}/api/v1/admin/createUser`,
                requestBody,
                { headers }
            );

            // If the request is successful, you can handle the response data here
            const { success: apiSuccess, message } = response.data;
            setSuccess(apiSuccess);

            if (!apiSuccess) {
                setError(message);
            }
        } catch (err) {
            if (axios.isAxiosError(err)) {
                // Handle Axios error
                setError(err.response?.data?.message || 'An unknown error occurred');
            } else {
                // Handle other types of errors
                setError('An unknown error occurred');
            }
        } finally {
            setLoading(false);
        }
    };

    return {
        signup,
        loading,
        error,
        success,
    };
};

export default useSignup;
