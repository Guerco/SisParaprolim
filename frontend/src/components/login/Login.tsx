import './Login.css';
import { useState, type FormEvent } from 'react';
import CampoTexto from '../cadastro/CampoTexto';   // ajustar o caminho
import CampoSenha from '../elementos/CampoSenha';   // ajustar o caminho
import LoginCreditos from './LoginCreditos';
import logo from '../../assets/logo-login.png';    // colocar o arquivo aqui

interface LoginProps {
    aoEntrar: (user: string, password: string) => void;
    entrando?: boolean;
}

export default function Login({ aoEntrar, entrando = false }: LoginProps) {
    const [usuario, setUsuario] = useState('');
    const [senha, setSenha] = useState('');

    function entrar(e: FormEvent) {
        e.preventDefault();
        aoEntrar(usuario.trim(), senha);
    }

    return <main className="login">
        <form className="login-cartao" onSubmit={entrar}>
            <header className="login-topo">
                <img src={logo} alt="Paraprolim" />
            </header>

            <div className="login-corpo">
                <h1 className="login-titulo">Entrar</h1>

                <CampoTexto
                    id="usuario"
                    rotulo="Usuário"
                    valor={usuario}
                    aoMudar={setUsuario}
                    obrigatorio
                />
                <CampoSenha
                    id="senha"
                    rotulo="Senha"
                    valor={senha}
                    aoMudar={setSenha}
                    obrigatorio
                />

                <button type="submit" className="botao botao--secundario login-entrar" disabled={entrando}>
                    {entrando ? 'Entrando...' : 'Entrar'}
                </button>

                <LoginCreditos />
            </div>
        </form>
    </main>;
}