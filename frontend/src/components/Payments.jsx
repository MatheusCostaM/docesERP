import styled from 'styled-components';
import { useState } from "react";
import ListAPI from "../services/List"

const Wide = styled.div`
width: 70vw;
height: 80vh;
display: flex;
justify-content: center;

`;

const Payments = () => {

    return(
        <Wide>
            <ListAPI api='/payments' colunas={["name", "phone", "access"]}/>
        </Wide>
    );


};

export default Payments;