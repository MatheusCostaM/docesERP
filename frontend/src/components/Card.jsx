import styled from "styled-components";

const Wide = styled.div`
width: 15vh;
height: 15vh;
background-image: url(${props => props.$image});
border-radius: 10px;
background-size: cover;       
background-position: center;   
border: 2px solid gray;
box-shadow: 2px 2px 2px black;
`;

const Card = ({image}) =>{

    console.log(image);

    return(
        <Wide $image={image}/>
    )
}

export default Card;