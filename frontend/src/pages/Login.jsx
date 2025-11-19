import LoginInterface from "../components/LoginInterface"
import styled from "styled-components"

const Wide = styled.div`
width: 100vw;
height: 100vh;
display: flex;
justify-content: center;
align-items: center;
`; 

const Login = ({setScreen}) => {

  return (
    <Wide>
      <LoginInterface setScreen={setScreen}/>
    </Wide>
  )
}

export default Login
