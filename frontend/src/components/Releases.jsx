import styled from 'styled-components';
import { useState } from "react";
import ListAPI from "../services/List"

const Wide = styled.div`
width: 70vw;
height: 80vh;
display: flex;
justify-content: center;

`;

const Releases = () => {

    return(
        <Wide>
            <ListAPI api='/releases/:id' colunas={["client_id", "value", "date"]}/>
        </Wide>
    );


};

export default Releases;