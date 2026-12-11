import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { SwiperSlide } from 'swiper/react';

export const Container = styled.div`
  
  cursor: grab;
  .swiper {
    padding-right: 40px;
    position: relative; 
  }
  
  .swiper-button-next,
  .swiper-button-prev {
    color: ${(props) => props.theme.purple}; /* cor das setas */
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

  padding-left: 40px;
`;

export const Title = styled.h2`
  font-size: 36px;
  font-weight: 800;
  color: ${(props) => props.theme.purple};
  padding-bottom: 12px;
  position: relative;
  text-align: center;
  margin-bottom: 40px;
  margin-top: 20px;

  &::after{
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 56px;
    height: 4px;
    background-color: ${(props) => props.theme.purple};
  }
`;


export const Slide = styled(SwiperSlide)`
  background-image: url(${(props) => props.image});
  background-position: center;
  background-size: cover;
  border-radius: 20px;
  display: flex;
  align-items: center;
  padding: 20px 10px;
  width: 100%;
  height: 250px;
`;

export const CategoryButton = styled(Link)`
  color: ${(props) => props.theme.white};
    background-color: rgba(0, 0, 0, 0.5);
    padding: 10px 30px;
    border-radius: 30px;
    font-size: 22.5px;
    font-weight: bold;
    margin-top: 100px;
    text-decoration: none;

    &:hover {
        background-color: ${(props) => props.theme.purple};
    }
`
