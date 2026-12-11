import { useEffect, useState } from 'react';
import { api } from '../../services/api';

import { Container, Title, Slide, CategoryButton } from './styles';

// SWIPER
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

// CSS DO SWIPER
import 'swiper/css';
import 'swiper/css/navigation';

export function CategoryCarousel() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function loadCategories() {
      const { data } = await api.get('/categories');

      const withoutDesserts = data.filter(
        (category) => !category.name.toLowerCase().includes('sobremesa'),
      );

      setCategories(withoutDesserts);
    }

    loadCategories();
  }, []);

  const slides = categories.length > 0 ? [...categories, ...categories] : [];

  return (
    <Container>
      <Title>CATEGORIAS</Title>

      <Swiper
  modules={[Navigation]}
  navigation={{ hideOnClick: false }}
  loop={categories.length > 1} 
  spaceBetween={20}
  breakpoints={{
    0: { slidesPerView: 2 },
    690: { slidesPerView: 3 },
    1280: { slidesPerView: 4 },
  }}
>
  {categories.length > 0 &&
    [...categories, ...categories].map((category, index) => (
      <SwiperSlide key={index}>
        <Slide image={category.url}>
          <CategoryButton
            to={{
              pathname: '/cardapio',
              search: `?categoria=${category.id}`,
            }}
          >
            {category.name} </CategoryButton>
        </Slide>
      </SwiperSlide>
    ))}
</Swiper>
    </Container>
  );
}