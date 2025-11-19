import styled from 'styled-components';
import { useState } from "react";
import List from "../services/List"
import { useFetch } from '../services/useFetch';
import CreateClient from './CreateClient';

const Wide = styled.div`
width: 70vw;
height: 80vh;
display: flex;
justify-content: space-around;
flex-direction: column;
align-items: center;
`;

const Clients = () => {

    const response = useFetch('/clients','GET');

    const rowMap = {
        name: "Nome",
        phone: "Telefone",
    }

    return(
        <Wide>
            <CreateClient/>
            <List data={response.data} rowMap={rowMap}/>
        </Wide>
    );


};

export default Clients;