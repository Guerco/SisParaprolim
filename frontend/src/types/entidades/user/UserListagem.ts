export default interface UserListagem {
    id: number;
    name: string;
    user: string;
    email: string | null;
    role: 'admin' | 'professor' | 'cadastro';
}