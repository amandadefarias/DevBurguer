import { yupResolver } from "@hookform/resolvers/yup";
import { Image } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import * as yup from "yup";

import { api } from "../../../services/api";
import {
    Container,
    ContainerCheckbox,
    DeleteButton,
    ErrorMessage,
    Form,
    Input,
    InputGroup,
    Label,
    LabelUpload,
    Select,
    SubmitButton,
} from "./styles";

const schema = yup.object({
    name: yup.string().required("Digite o nome do produto"),
    price: yup
        .number()
        .positive("O preço deve ser maior que zero")
        .required("Digite o preço do produto")
        .typeError("Digite o preço do produto"),
    category: yup.object().required("Escolha uma categoria"),
    offer: yup.bool(),
});

export function EditProduct() {
    const [fileName, setFileName] = useState(null);
    const [categories, setCategories] = useState([]);
    const navigate = useNavigate();

    const { state } = useLocation();
    const product = state?.product;

    useEffect(() => {
        async function loadCategories() {
            const { data } = await api.get("/categories");

            setCategories(data);
        }

        loadCategories();
    }, []);

    const {
        register,
        control,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });

    const onSubmit = async (data) => {
        const productFormData = new FormData();

        productFormData.append("name", data.name);
        productFormData.append("price", Math.round(data.price * 100));
        productFormData.append("category_id", data.category.id);
        productFormData.append("offer", data.offer);

        // sem foto nova, a API mantém a foto atual
        if (data.file?.length > 0) {
            productFormData.append("file", data.file[0]);
        }

        await toast.promise(api.put(`/products/${product.id}`, productFormData), {
            pending: "Editando o produto...",
            success: "Produto editado com sucesso",
            error: "Falha ao editar o produto, tente novamente",
        });

        setTimeout(() => {
            navigate("/admin/produtos");
        }, 2000);
    };

    async function deleteProduct() {
        if (!window.confirm("Deseja deletar este produto?")) return;

        await toast.promise(api.delete(`/products/${product.id}`), {
            pending: "Deletando o produto...",
            success: "Produto deletado com sucesso",
            error: "Falha ao deletar o produto, tente novamente",
        });

        navigate("/admin/produtos");
    }

    // página aberta direto pela URL, sem clicar no lápis
    if (!product) {
        return <Navigate to="/admin/produtos" replace />;
    }

    return (
        <Container>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <InputGroup>
                    <Label>Nome</Label>
                    <Input
                        type="text"
                        {...register("name")}
                        defaultValue={product.name}
                    />
                    <ErrorMessage>{errors?.name?.message}</ErrorMessage>
                </InputGroup>

                <InputGroup>
                    <Label>Preço</Label>
                    <Input
                        type="number"
                        step="0.01"
                        {...register("price")}
                        defaultValue={product.price / 100}
                    />
                    <ErrorMessage>{errors?.price?.message}</ErrorMessage>
                </InputGroup>

                <InputGroup>
                    <LabelUpload>
                        <Image />
                        <input
                            type="file"
                            {...register("file")}
                            accept="image/png, image/jpeg"
                            onChange={(value) => {
                                setFileName(value.target.files[0]?.name);
                                register("file").onChange(value);
                            }}
                        />

                        {fileName || "Upload do Produto"}
                    </LabelUpload>
                </InputGroup>

                <InputGroup>
                    <Label>Categoria</Label>
                    <Controller
                        name="category"
                        control={control}
                        defaultValue={product.category}
                        render={({ field }) => (
                            <Select
                                {...field}
                                options={categories}
                                getOptionLabel={(category) => category.name}
                                getOptionValue={(category) => category.id}
                                placeholder="Categorias"
                                menuPortalTarget={document.body}
                            />
                        )}
                    />
                    <ErrorMessage>{errors?.category?.message}</ErrorMessage>
                </InputGroup>

                <InputGroup>
                    <ContainerCheckbox>
                        <input
                            type="checkbox"
                            id="offer"
                            defaultChecked={product.offer}
                            {...register("offer")}
                        />
                        <Label htmlFor="offer">Produto em Oferta?</Label>
                    </ContainerCheckbox>
                </InputGroup>

                <SubmitButton>Editar Produto</SubmitButton>
                <DeleteButton type="button" onClick={deleteProduct}>
                    Deletar Produto
                </DeleteButton>
            </Form>
        </Container>
    );
}
