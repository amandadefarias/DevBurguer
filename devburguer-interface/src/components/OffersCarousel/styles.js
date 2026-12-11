import styled from 'styled-components';


export const Container = styled.div`
  padding-left: 40px;  /* move pra fora do .swiper */
  padding-bottom: 40px;

  .swiper {
    padding-right: 40px;
    position: relative;
    
    padding-top: 60px;  /* ESPAÇO pra imagem subir */
  }

  .swiper-slide {
    overflow: none;
  }

  .swiper-button-next,
  .swiper-button-prev {
    color: ${(props) => props.theme.purple};
    top: 50%;
    transform: translateY(-50%);
    width: 40px;
    height: 40px;
    border-radius: 50%;
  }

  .swiper-button-next {
    right: 10px;
  }

  .swiper-button-prev {
    left: -10px;
  }
`;


export const Title = styled.h2`
  font-size: 36px;
  font-weight: 800;
  color: ${(props) => props.theme.gren};
  padding-bottom: 12px;
  position: relative;
  text-align: center;
  margin: 40px 0;

  &::after{
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 56px;
    height: 4px;
    background-color: ${(props) => props.theme.gren};
  }
`;




