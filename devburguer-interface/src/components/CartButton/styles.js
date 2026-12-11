import styled from "styled-components";

export const ContainerButton = styled.button`
    background-color: ${(props) => props.theme.purple};
    width: 100%;
    height: 52px;
    border: 0;
    border-radius: 5px;
    color: ${(props) => props.theme.white};
   font-size: 30px;

   &:hover{
    background-color: ${(props) => props.theme.secondDarkPurple};
    border: 3px solid ${(props) => props.theme.white}
   }
`