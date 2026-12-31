import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "../components/layout/Layout";
import ListagemRouter from "./listagem/routes";
import CadastroRouter from "./cadastro/routes";
import LoginPage from "./LoginPage";
import { RotaProtegida, RotaPublica } from "../auth/RotasAcesso";
import HomePage from "./HomePage";

const AppRouter = () => (
    <BrowserRouter>
        <Routes>
            <Route element={<RotaPublica />}>
                <Route path="/login" element={<LoginPage />} />
            </Route>

            <Route element={<RotaProtegida />}>
                <Route element={<Layout />}>
                    <Route index element={<HomePage />} />
                    <Route path="/listagem/*" element={<ListagemRouter />} />
                    <Route path="/cadastro/*" element={<CadastroRouter />} />
                </Route>
            </Route>
        </Routes>
    </BrowserRouter>
);
export default AppRouter;