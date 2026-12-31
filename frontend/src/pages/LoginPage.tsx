import { useMutation } from '@tanstack/react-query';
import Login from '../components/login/Login';
import { login } from '../services/AuthService';
import { entrarSessao } from '../auth/sessao';

export default function LoginPage() {
    const { mutate, isPending } = useMutation({
        mutationFn: login,
        onSuccess: ({ token, user }) => entrarSessao({ token, usuario: user }),
    });

    return <>
        <title>Entrar - Paraprolim</title>
        <Login
            entrando={isPending}
            aoEntrar={(user, password) => mutate({ user, password })}
        />
    </>;
}