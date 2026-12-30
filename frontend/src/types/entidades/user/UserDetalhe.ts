export default interface UserDetalhe {
    data: {
        id: number;
        name: string;
        user: string;
        email: string | null;
        role: 'admin' | 'professor' | 'cadastro';
    };
}