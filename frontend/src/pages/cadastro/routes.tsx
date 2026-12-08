import { Routes, Route } from "react-router";
import ModalidadeCadastroPage from "./ModalidadeCadastroPage";
import TipoDeficienciaCadastroPage from "./TipoDeficienciaCadastroPage";

const CadastroRouter = () => (
    <Routes>
        <Route path="modalidades" element={<ModalidadeCadastroPage />} />
        <Route path="tipos-deficiencias" element={<TipoDeficienciaCadastroPage />} />
    </Routes>
);
export default CadastroRouter;