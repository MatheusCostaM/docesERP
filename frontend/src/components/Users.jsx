import styled from 'styled-components';
import { useState } from "react";
import List from "../services/List"
import { useFetch } from '../services/useFetch';
import CreateUser from './CreateUser';

const Wide = styled.div`
width: 70vw;
height: 80vh;
display: flex;
justify-content: space-around;
flex-direction: column;
align-items: center;
`;

const Users = () => {

    const response = useFetch('/users', 'GET');

    const rowMap = {
        name: "Nome",
        phone: "Telefone",
        access: "Acesso"
    }

    return(
        <Wide>
            <CreateUser/>
            <List data={response.data} rowMap={rowMap}/>
        </Wide>
    );


};

export default Users;