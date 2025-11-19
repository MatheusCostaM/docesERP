import styled from 'styled-components';
import { useState } from "react";
import { useFetch } from '../services/useFetch';
import Card from "./Card";

const Wide = styled.div`
width: 70vw;
height: 80vh;
display: flex;
justify-content: center;

`;

const Product = styled.div`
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

const Products = () => {
  const response = useFetch('/products','GET');

  return (
    <Wide>
      {response.data?.map((card, index) => (
        <Product key={index}>
        <h4>{card.line + " - " + card.name}</h4>
        <Card  image={card.image} />
        <h4>{"R$" + card.value}</h4>
        </Product>
        
      ))}
    </Wide>
  );
};

export default Products;