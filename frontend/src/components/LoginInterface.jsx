import { useState } from "react";
import styled from "styled-components";
import bcrypt from "bcryptjs";

const Interface = styled.div`
  width: 20vw;
  min-width: 300px;
  height: 45vh;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  text-align: center;
  padding: 20px;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 24px;
  color: #fff;
`;

const Formulario = styled.form`
  width: 100%;
  display: flex;
  height: 30vh;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 10px;
  padding: 20px;
`;

const Input = styled.input`
  width: 80%;
  padding: 10px;
  margin: 10px 0;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
  font-size: 16px;
  outline: none;

  ::placeholder {
    color: #eee;
  }
`;

const Button = styled.button`
  width: 50%;
  padding: 10px;
  margin-top: 10px;
  border-radius: 8px;
  border: none;
  background: rgba(255, 255, 255, 0.3);
  color: #fff;
  font-size: 16px;
  cursor: pointer;
  transition: 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.5);
    color: #000;
  }
`;

const ErrorMessage = styled.p`
  color: #ff6b6b;
  font-size: 14px;
`;

const LoginInterface = ({setScreen}) => {
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handlePhoneChange = (e) => {
    const apenasNumeros = e.target.value.replace(/\D/g, "");
    setPhone(apenasNumeros);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {

      const response = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
            password, 
            phone }),
        });


      if (!response.ok) {
        throw new Error("Telefone ou senha incorretos");
      }

      const data = await response.json();

      localStorage.setItem("token", data.token);
      localStorage.setItem("user_id", data.user.id);

      setScreen('dash');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Interface>
      <Title>LOGIN</Title>
      <Formulario onSubmit={handleSubmit}>
        <Input
          placeholder="Telefone"
          value={phone}
          onChange={handlePhoneChange}
        />
        <Input
          placeholder="Senha"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <ErrorMessage>{error}</ErrorMessage>}
        <Button type="submit">Entrar</Button>
      </Formulario>
    </Interface>
  );
};

export default LoginInterface;
