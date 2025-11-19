import styled from "styled-components";
import {useEffect, useState} from "react";
import { useFetch } from "../services/useFetch";
import bcrypt from 'bcryptjs';

const Button = styled.button`
background: rgba(64, 130, 109, 0.7);
height: 5vh;
margin: 3px;
max-width: 50%;
display: flex;
align-items: center;
justify-content: center;
box-shadow: 2px 2px 2px black;
`;

const Forms = styled.form`
width: 15vw;
max-height: 40vh;
display: flex;
flex-direction: column;
align-items: center;
margin: 10px;
background: rgba(255, 255, 255, 0.1);
backdrop-filter: blur(10px);
-webkit-backdrop-filter: blur(10px);
border: 1px solid rgba(255, 255, 255, 0.3);
border-radius: 20px;
padding: 10px;

input,select{
    all: unset;
    margin: 3px;
    border-radius: 5px;
    border: 1px solid gray;
    box-shadow: 2px 2px 2px black;

    &:hover{
    transform: scale(1.02);
    }

    &:focus{
    transform: scale(1.02);
    }
}
    select{
    text-align: center;
    }
    p{
    margin:0;
    text-align: center;
    color: crimson;
    font-size: 12px;
    text-shadow: 2px 2px 2px black;
    }
`;

const Close = styled.button`
background: none;
width: 2vw;
height: 2vw;
border: none;
color: crimson;
cursor: pointer;
margin:0;
padding:0;
left: 45%;
position: relative;
text-shadow: 2px 2px 2px black;

    &:hover{
    transform: scale(1.1);
    }

  &:focus {
    outline: none;
    box-shadow: none;
  }

  &:active {
    outline: none;
    box-shadow: none;
  }
`;


const CreateUser = () => {
    const [create, setCreate] = useState(false);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [access, setAccess] = useState("user");
    const [error, setError] = useState("");

    const createSubmit = async (e) => {
        e.preventDefault();

        if (!name || !phone || !password || !access) {
            setError("Todos os campos são obrigatórios!");
            return;
        }

        setError(""); 

        const hashedPassword = bcrypt.hashSync(password, 10);

        const body = {
            name,
            phone,
            password: hashedPassword,
            access
        };

        console.log(body);

        const response = await fetch(`${import.meta.env.VITE_API_URL}/users`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`
            },
            body: JSON.stringify(body)
        });

        if (!response.ok) {
            const errData = await response.json(); 
            console.error(errData);
            setError(errData.error || "Erro ao criar usuário");
            return;
        }

        
        const data = await response.json();
        console.log("Usuário criado:", data);
    };

    return (
        <>
            {!create ? (
                <Button onClick={() => setCreate(true)}>Criar Usuário</Button>
            ) : (
                <Forms onSubmit={createSubmit}>
                    <Close type="button" onClick={() => setCreate(false)}>x</Close>

                    <input placeholder="Nome" onChange={(e) => setName(e.target.value)} />
                    <input type="number" placeholder="Telefone" onChange={(e) => setPhone(e.target.value)} />
                    <input type="password" placeholder="Senha" onChange={(e) => setPassword(e.target.value)} />

                    <select onChange={(e) => setAccess(e.target.value)}>
                        <option value="user">Usuário</option>
                        <option value="adm">Admin</option>
                    </select>

                    {error && <p>{error}</p>}

                    <Button type="submit">Criar</Button>
                </Forms>
            )}
        </>
    );
};


export default CreateUser;