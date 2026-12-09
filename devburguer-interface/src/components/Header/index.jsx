import {
  Container,
  HeaderLink,
  LinkContainer,
  Logout,
  Navigation,
  Options,
  Profile,
    Content,
} from './styles';

import { UserCircle, ShoppingCart } from '@phosphor-icons/react';
import { useNavigate, useLocation } from 'react-router-dom';
import {useUser} from '../../hooks/UserContext';

export function Header() {
    const navigate = useNavigate();
    const {logout, userInfo} = useUser();
   const { pathname } = useLocation();

    function logoutUser( ) {
        logout();
        navigate('/login');
    }

  return (
    <Container>
      <Content>
        <Navigation>
          <div>
            <HeaderLink to="/" $isActive ={pathname === '/' }>Home</HeaderLink>
            <hr />
            <HeaderLink to="/cardapio" $isActive={pathname === '/cardapio'}>Cardápio</HeaderLink>
          </div>
        </Navigation>
        <Options>
          <Profile>
            <UserCircle color="#fff" size={24} weight="fill" />
            <div>
              <p>
                Olá, <span>{userInfo.name}</span>
              </p>
              <Logout onClick={logoutUser}>Sair</Logout>
            </div>
          </Profile>

          <LinkContainer>
          <ShoppingCart color="#fff" size={24} weight="fill" />
        <HeaderLink to="/carrinho">Carrinho</HeaderLink>
        </LinkContainer>
        </Options>
    
        
      </Content>
    </Container>
  );
}
