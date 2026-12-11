import styled from 'styled-components';

export const Container = styled.footer`
  background-color: ${(props) => props.theme.darkPurple};
  height: 50px;
  width: 100%;
  display: flex; 
  align-items: center;
  justify-content: center;

  p{
    color: ${(props) => props.theme.white};
    font-size: 14px;
    font-weight: lighter;

  }
`;  