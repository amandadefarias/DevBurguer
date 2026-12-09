import Logo from "../../assets/Logo 1.svg";
import { Container, Banner, Title, Content } from "./styles";
import {CartItems} from '../../components/CartItems'
import {CartResume} from '../../components/CartResume'

export function Cart(){

    return(
        <Container>
            <Banner>
                <img src={Logo} alt="Logo do DevBurguer" />
            </Banner>
            <Title>Checkout - Pedido</Title>
            <Content>
                <CartItems />
                <CartResume />
            </Content>
        </Container>
    );
}