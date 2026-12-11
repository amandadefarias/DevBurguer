import { Link as ReactLink } from "react-router-dom"; 
import styled from "styled-components"; 

import BackgoundLogin from "../../assets/background-login.png";
import Background from "../../assets/background.svg";

export const Container = styled.div`
   display: flex;
   height: 100vh;
   width: 100vw;
`;

export const LeftContainer = styled.div`
   background: url('${BackgoundLogin}');
    background-size: cover;
    background-position: center;
    height: 100%;
    width: 100%;
    max-width: 50%;

    display: flex;
    align-items: center;
    justify-content: center;

    img {
        width: 80%;
    }
`;

export const RightContainer = styled.div`
   display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    height: 100%;
    width: 100%;
    max-width: 50%;

    background: url('${Background}');
    background-color: #161616;

    p {
        color: ${(props) => props.theme.white};
        font-size: 18px;
        font-weight: 600;
        

        a{
            text-decoration: underline;
            cursor: pointer;
            font-weight: 400;
        }
    }
`;

export const Title = styled.h2`
   font-family: ${(props) => props.theme.roadRageFont};
   font-size: 40px;
    color: ${(props) => props.theme.white};

    span {
        color: ${(props) => props.theme.purple};
        font-family:  ${(props) => props.theme.roadRageFont};
        font-size: 40px;
        font-weight: 600;
    }
`;

export const Form = styled.form`
   display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 20px;
    width: 100%;
    max-width: 400px;
`;

export const InputContainer = styled.div`
   display: flex;
    flex-direction: column;
    gap: 5px;
    width: 100%;

    input{
        width: 100%;
        border: none;
        border-radius: 5px;
        height: 52px;
        padding: 0 16px;
    }

    label{
        font-size: 18px;
        color: ${(props) => props.theme.white};   
    }

    p {
        font-weight: 400;
        font-size: 14px;
        color: #fcd305;
        line-height: 80%;
        height: 10px;
    }
           
`;

export const Link = styled(ReactLink)`
    text-decoration: none;
    color: ${(props) => props.theme.white};
`


