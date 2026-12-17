import { CheckCircle, Pencil, XCircle } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { useNavigate } from "react-router-dom";

import { api } from "../../../services/api";
import { formatPrice } from "../../../utils/fortmatPrice";
import { Container, EditButton, ProductImage } from "./styles";

export function Products() {
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        async function loadProducts() {
            const { data } = await api.get("/products");

            setProducts(data);
        }

        loadProducts();
    }, []);

    function isOffer(offer) {
        if (offer) {
            return <CheckCircle color="#61A120" size="28" />;
        } else {
            return <XCircle color="#FF3205" size="28" />;
        }
    }

    function editProduct(product) {
        navigate("/admin/editar-produto", { state: { product } });
    }

    return (
        <Container>
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="tabela de produtos">
                    <TableHead>
                        <TableRow>
                            <TableCell>Nome</TableCell>
                            <TableCell align="center">Preço</TableCell>
                            <TableCell align="center">Produto em Oferta</TableCell>
                            <TableCell align="center">Imagem do Produto</TableCell>
                            <TableCell align="center">Editar Produto</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {products.map((product) => (
                            <TableRow
                                key={product.id}
                                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                            >
                                <TableCell component="th" scope="row">
                                    {product.name}
                                </TableCell>
                                <TableCell align="center">
                                    {formatPrice(product.price)}
                                </TableCell>
                                <TableCell align="center">{isOffer(product.offer)}</TableCell>
                                <TableCell align="center">
                                    <ProductImage src={product.url} alt={product.name} />
                                </TableCell>
                                <TableCell align="center">
                                    <EditButton
                                        aria-label={`Editar ${product.name}`}
                                        onClick={() => editProduct(product)}
                                    >
                                        <Pencil />
                                    </EditButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Container>
    );
}
