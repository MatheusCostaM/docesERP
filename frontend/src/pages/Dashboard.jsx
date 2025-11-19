import styled from "styled-components"
import {useState} from 'react';
import Menu from "../components/Menu";
import Users from "../components/Users";
import Clients from "../components/Clients";
import Products from "../components/Products";
import Stocks from "../components/Stocks";
import Releases from "../components/Releases";
import Payments from "../components/Payments";

const Wide = styled.div`
width: 100vw;
height: 100vh;
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
`; 

const MapTranslation = {
  users: "Usuários",
  stocks: "Estoques",
  products: "Produtos",
  payments: "Pagamentos",
  clients: "Clientes",
  releases: "Vendas"
};

const Dashboard = () => {
    
    const [activeScreen, setActiveScreen] = useState('users');

    const renderScreen = () => {
      switch (activeScreen) {
        case "users":
          return <Users />;
        case "clients":
          return <Clients />;
        case "products":
          return <Products />;
        case "stocks":
          return <Stocks />;
        /*case "releases":
          return <Releases/>;
        case "payments":
          return <Payments/>;*/
        default:
          return null;
      }
    };

    
  return (
    <Wide>
        <Menu setActiveScreen={setActiveScreen}></Menu>
        <h3>{MapTranslation[activeScreen]}</h3>
        {renderScreen()}
    </Wide>
  )
}

export default Dashboard;
