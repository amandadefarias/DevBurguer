import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import * as yup from "yup";
import { useUser } from "../../hooks/UserContext";


import { Container, LeftContainer, RightContainer, Title, Form, InputContainer, Link } from "./styles";
import Logo from "../../assets/Logo 1.svg";
import { Button } from "../../components/Button"
import { api } from "../../services/api";

export function Login() {
    const navigate = useNavigate();
    const { putUserData} = useUser();

    const schema = yup
    .object({
        email: yup.string().email("Digite um email válido").required("O email é obrigatório"),
        password: yup.string().min(6, "A senha deve conter no mínimo 6 caracteres").required("A senha é obrigatória"),
    })
    .required();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),  
    });
    const onSubmit = async (data) => {
        const {data: userData} = await toast.promise(
            api.post("/sessions", {
            email: data.email,
            password: data.password,
        }),
        {
            pending: "Verificando suas credenciais...",
            success: {
                render() {
                    setTimeout(() => {
                        if(userData?.admin){
                            navigate('/admin/pedidos');
                        } else {
                            navigate('/');
                        }
                        
                    }, 2000);
                    return "Seja bem-vindo(a)!";
                },
            },
            error: "Email ou senha incorretos",
        }
        )
        
        putUserData(userData);
        
    }

  return (
    <Container>
        <LeftContainer>
            <img src={Logo} alt="Logo do DevBurguer" />
        </LeftContainer>
        <RightContainer>
            <Title>
                Bem-vindo ao <span>DevBurguer!</span>
                <br></br>
                Acesse com seu <span>login e senha.</span>
            </Title>

            <Form onSubmit={handleSubmit(onSubmit)}>
                <InputContainer>
                <label>Email</label>
                <input type="email" placeholder="Digite seu email" {...register("email")} />
                <p>{errors?.email?.message}</p>
                </InputContainer>

                <InputContainer>
                <label>Senha</label>
                <input type="password" placeholder="Digite sua senha" {...register("password")} />
                <p>{errors?.password?.message}</p>
                </InputContainer>
                <Button type="submit">Entrar</Button>
            </Form>
            <p>Ainda não possui uma conta? <Link to="/cadastro">Clique aqui.</Link></p>
        </RightContainer>
    </Container>
  )
}