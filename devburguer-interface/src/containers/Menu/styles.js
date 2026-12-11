import styled from "styled-components";
import BannerHamburguer from "../../assets/banner-hamburguer.svg";
import Background from "../../assets/background.svg";
import { Link } from "react-router-dom";

export const Container = styled.div`
    width: 100%;
    min-height: 100vh;
    background-color: ${(props) => props.theme.secondWhite};

     background: linear-gradient(
        rgba(255, 255, 255, 0.6),
        rgba(255, 255, 255, 0.6)
    ),
    url('${Background}');
`;

export const Banner = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    height: 480px;
    width: 100%;
    position: relative;
    
    background: url('${BannerHamburguer}'), no-repeat;
    background-color: ${(props) => props.theme.mainBlack};
    background-position: center;
    background-size: cover;

    h1{
        font-family: ${(props) => props.theme.roadRageFont};
        font-size: 90px;
        color: ${(props) => props.theme.darkWhite};
        line-height: 65px;
        position: absolute;

        right: 20%;
        top: 25%;

        span{
            display: block;
            color: ${(props) => props.theme.white};
            font-size: 20px;
        }
    }
`;

export const CategoryMenu = styled.div`
   display: flex;
   justify-content: center;
   gap: 50px;
   margin-top: 30px;
`;

export const CategoryButton = styled(Link)`
    text-decoration: none;
    cursor: pointer;
    background: none;
    color: ${(props) => (props.$isActiveCategory ? props.theme.purple : '#424242')};
    font-size: 24px;
    font-weight: 550;
    padding-bottom: 5px;
    line-height: 20px;
    border: none;
    border-bottom: ${(props) => props.$isActiveCategory && `3px solid ${props.theme.purple}`};
`;

export const ProductsContainer = styled.div`
   display: grid;
   grid-template-columns: repeat(3, 1fr);
   padding: 40px;
   gap:70px;
   justify-content: center;
   max-width: 1200px;
   margin: 50px auto 0;
`;
