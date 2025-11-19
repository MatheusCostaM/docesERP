import styled from 'styled-components';


const Wide = styled.div`

width: 10vw;
height: 100vh;
position: fixed;
index-z: 3;
left: 0%;
background: gray;
display: flex;
align-items: center;
justify-content: center;

`;

const ContentItems = styled.div`

display: flex;
flex-direction: column;
align-items: center;
justify-content: space-around;

`;

const Items = styled.button`
  background: none;
  border: none;
  color: white;
  width: 100%;
  cursor: pointer;

  &:focus {
    outline: none;
    box-shadow: none;
  }

  &:active {
    outline: none;
    box-shadow: none;
  }
`;


const Menu = ({setActiveScreen}) => {

    return(
        <Wide>
            <ContentItems>
                <Items onClick={() => {setActiveScreen('users')}}>Usuários</Items>
                <Items onClick={() => {setActiveScreen('stocks')}}>Estoque</Items>
                <Items onClick={() => {setActiveScreen('releases')}}>Vendas</Items>
                <Items onClick={() => {setActiveScreen('products')}}>Produtos</Items>
                <Items onClick={() => {setActiveScreen('payments')}}>Pagamentos</Items>
                <Items onClick={() => {setActiveScreen('clients')}}>Clientes</Items>
            </ContentItems>
        </Wide>
    )
}

export default Menu;