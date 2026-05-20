// Libraries
import React from "react";
import styled from "styled-components";

// Images
import bg from "../../../assets/images/bg-login.png";
import logo from "../../../assets/images/logo.png";

// Components
import { Logo } from "../../../components/Logo";
import { Text } from "../../../components/Text";
import { Button } from "../../../components/Button";

import { Input } from "antd";
// import useLogin from '@pigdata/hooks/Authorization/login';
import { useNavigate } from "react-router-dom";
import { useAuth } from "@pigdata/hooks/Authorization/AuthProvider";

type Props = {};

const Background = styled.div`
  background-image: url(${bg});
`;

const Login = (props: Props) => {
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [invalidInput, setInvalidInput] = React.useState(false);
  const [loginResult, setLoginResult] = React.useState(true);
  // const { login, loading, error } = useLogin();
  const navigate = useNavigate();

  const auth = useAuth();

  const handleLogin = async () => {
    if (username !== "" && password !== "") {
      const result = await auth.loginAction({ username, password });
      setLoginResult(result);
      return;
    }

    if (username !== "" || password !== "") {
      setInvalidInput(true);
    } else setInvalidInput(false);
  };

  const handleEnter = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleLogin();
    }
  };
  return (
    <Background className="h-screen relative">
      <div className="absolute w-40 top-1/4 left-1/2 max-sm:left-1/3">
        <div className="md:flex justify-center items-center flex-row gap-10">
          <Logo url={logo} />
          <div className="flex-1 whitespace-nowrap justify-center flex flex-col items-center">
            <Text className="" color="white" size={28}>
              Log in to PIG Data
            </Text>
            <Text color="white" size={16}>
              New user? Try free trial now{" "}
            </Text>
            <div className="flex flex-col gap-3 mt-10 mb-5">
              <Input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Account Name"
                className="w-80"
                status=""
              />
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                onKeyDown={handleEnter}
              />
            </div>
            <div>
              <Button
                type="primary"
                className="w-80 h-10 text-white font-bold"
                disabled={auth.loading}
                loading={auth.loading}
                onClick={handleLogin}
              >
                Login
              </Button>
            </div>
            <div>
              {auth.error && (
                <p style={{ color: "red" }}>
                  An Error has occured: {auth.error}
                </p>
              )}
              {/* {loginResult && <p>Login successfull!</p>} */}

              {invalidInput && <>Please enter valid credentials</>}
            </div>
          </div>
        </div>
      </div>
    </Background>
  );
};

export default Login;
