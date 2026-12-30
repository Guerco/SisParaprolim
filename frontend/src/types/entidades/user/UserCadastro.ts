export default interface UserCadastro {
    name: string;
    user: string;
    email: string | null;
    password?: string;
    role: 'admin' | 'professor' | 'cadastro';
}