import { Routes, Route } from "react-router";
import CepCadastroPage from "./CepCadastroPage";
import ModalidadeCadastroPage from "./ModalidadeCadastroPage";
import TipoDeficienciaCadastroPage from "./TipoDeficienciaCadastroPage";

const CadastroRouter = () => (
    <Routes>
        <Route path="ceps" element={<CepCadastroPage />} />
        <Route path="modalidades" element={<ModalidadeCadastroPage />} />
        <Route path="tipos-deficiencias" element={<TipoDeficienciaCadastroPage />} />
    </Routes>
);
export default CadastroRouter;