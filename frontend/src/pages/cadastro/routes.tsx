import { Routes, Route } from "react-router";
import AtletaCadastroPage from "./AtletaCadastroPage";
import CepCadastroPage from "./CepCadastroPage";
import DeficienciaCadastroPage from "./DeficienciaCadastroPage";
import ModalidadeCadastroPage from "./ModalidadeCadastroPage";
import TipoDeficienciaCadastroPage from "./TipoDeficienciaCadastroPage";
import UserCadastroPage from "./UserCadastroPage";

const CadastroRouter = () => (
    <Routes>
        <Route path="atletas" element={<AtletaCadastroPage />} />
        <Route path="atletas/:id" element={<AtletaCadastroPage />} />
        <Route path="ceps" element={<CepCadastroPage />} />
        <Route path="ceps/:id" element={<CepCadastroPage />} />
        <Route path="deficiencias" element={<DeficienciaCadastroPage />} />
        <Route path="deficiencias/:id" element={<DeficienciaCadastroPage />} />
        <Route path="modalidades" element={<ModalidadeCadastroPage />} />
        <Route path="modalidades/:id" element={<ModalidadeCadastroPage />} />
        <Route path="tipos-deficiencias" element={<TipoDeficienciaCadastroPage />} />
        <Route path="tipos-deficiencias/:id" element={<TipoDeficienciaCadastroPage />} />
        <Route path="users" element={<UserCadastroPage />} />
        <Route path="users/:id" element={<UserCadastroPage />} />
    </Routes>
);
export default CadastroRouter;