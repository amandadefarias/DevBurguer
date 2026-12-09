import { useEffect, useState } from 'react';
import { api } from '../../services/api';

import { Container, Title } from './styles';
import { formatPrice } from '../../utils/fortmatPrice';

// SWIPER
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

// CSS DO SWIPER
import 'swiper/css';
import 'swiper/css/navigation';
import { CardProduct } from '../CardProduct';


export function OffersCarousel() {
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      const { data } = await api.get('/products');

      const onlyOffers = data.filter((product) => product.offer).map((product) => ({currencyValue: formatPrice(product.price), ...product}));
      setOffers(onlyOffers);
    }

    loadProducts();
  }, []);

  // Duplicando o array de categorias para garantir loop infinito
  const slides = offers.length > 0 ? [...offers, ...offers] : [];

  return (
    <Container>
      <Title>OFERTAS DO DIA</Title>

      <Swiper
  modules={[Navigation]}
  navigation={{ hideOnClick: false }}
  loop={offers.length > 1} // loop só se houver mais de 1 slide
  spaceBetween={20}
  breakpoints={{
    0: { slidesPerView: 2 },
    690: { slidesPerView: 3 },
    1280: { slidesPerView: 4 },
  }}
>
  {offers.length > 0 &&
    [...offers, ...offers].map((product, index) => (
      <SwiperSlide key={`${offers.id}-${index}`}>
    <CardProduct product={product} />
  </SwiperSlide>
    ))}
</Swiper>
    </Container>
  );
}