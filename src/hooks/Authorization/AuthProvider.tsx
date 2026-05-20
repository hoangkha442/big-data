import React, {
  useContext,
  createContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

interface UserType {
  name: string;
  // Add more fields as per your user object
}

interface LoginData {
  username: string;
  password: string;
}

interface LoginResponse {
  data: string;
}

interface FetchDataProps {
  path: string;
  host?: string;
  metric?: string;
  limit?: string;
  time?: string;
  TraceId?: string;
  Service?: string;
  SpanId?: string;
  Device?: string;
}

interface AuthContextType {
  token: string;
  user: UserType | null;
  loginAction: (data: LoginData) => Promise<boolean>;
  error: string | null;
  loading: boolean;
  logOut: () => void;
  fetchData: (params: FetchDataProps) => Promise<any>;
  getUserInfor: () => UserType | null;
}

interface LoginRequestBody {
  username: string;
  password: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserType | null>(null);
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("authToken")
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

  const loginAction = async ({
    username,
    password,
  }: LoginData): Promise<boolean> => {
    setLoading(true);
    setError(null);

    try {
      // Create the request body
      const requestBody: LoginRequestBody = {
        username,
        password,
      };

      // Make the POST request to the login API
      const response = await axios.post<LoginResponse>(
        `${apiBaseUrl}/api/v1/login`,
        requestBody
      );

      // Store the token in local storage and setToken, also navigate to page if successfull
      const token = response.data.toString();
      localStorage.setItem("authToken", token);
      setUser({ name: username });
      setToken(token);
      navigate("/getting-started");
      // Login is successful

      return true;
    } catch (err) {
      console.log('err: ', err);
      if (axios.isAxiosError(err)) {
        // Handle Axios error
        setError(err.response?.data?.message || "An unknown error occurred");
      } else {
        // Handle other types of errors
        setError("An unknown error occurred");
      }

      // Login failed
      return false;
    } finally {
      setLoading(false);
    }
  };

  const getUserInfor = () => {
    return user;
  };

  // Custom fetch data hook
  const fetchData = async (params: FetchDataProps) => {
    try {
      const response = await axios.post(
        `${apiBaseUrl}${params.path}`,
        {
          Host: params.host,
          Limit: params.limit,
          Time: params.time,
          Metric: params.metric,
          TraceId: params.TraceId,
          Service: params.Service,
          SpanId: params.SpanId,
          Device: params.Device,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      // console.log(response.data)

      return response.data;
    } catch (error) {
      console.error("Error fetching data:", error);
      if (error.response.status == 401) navigate("/login");
      return false;
    } finally {
      // console.log('final')
    }
  };

  const checkTokenValidity = async () => {
    if (!token) return;
    try {
      const response = await axios.get(`${apiBaseUrl}/api/v1/token/verify`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      // console.log(response);
      // if (response.data.valid) {
      //     // Optionally update the user state with the returned user data
      //     setUser(response.data.user);
      // } else {
      //     logOut();
      if (response.data) {
        setUser({ name: response.data });
      }

      // }
    } catch (error) {
      console.error("Error validating token:", error);
      logOut();
    }
  };

  const logOut = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("authToken");
    navigate("/login");
  };

  useEffect(() => {
    checkTokenValidity();
  }, [navigate]);

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        loginAction,
        logOut,
        error,
        loading,
        fetchData,
        getUserInfor,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
