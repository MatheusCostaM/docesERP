import styled from 'styled-components';
import { useState, useEffect } from "react";
import { useFetch } from '../services/useFetch';
import Card from "./Card";

const Wide = styled.div`
width: 70vw;
height: 80vh;
display: flex;
justify-content: center;

`;

const Stock = styled.div`
width: 25vh;
height: 25vh;
display: flex;
justify-content: center;
align-items: center;
flex-direction: column;

h4{
    margin: 0;
    padding: 0;
}

`;

const Stocks = () => {

    const response = useFetch(`/stocks/${localStorage.getItem('user_id')}`,'GET');
    console.log(response);

  return (
    <Wide>
      {response.data?.map((stock, index) => (
            <Stock key={index}>
            <h4>{stock.product.line + " - " + stock.product.name}</h4>
            <Card  image={stock.product.image} />
            <h4>{stock.quantity}</h4>
            </Stock>
        )
          
      )}
    </Wide>
  );
};

export default Stocks;