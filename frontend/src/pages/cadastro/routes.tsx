import { Routes, Route } from "react-router";
import TipoDeficienciaCadastroPage from "./TipoDeficienciaCadastroPage";

const CadastroRouter = () => (
    <Routes>
        <Route path="tipos-deficiencias" element={<TipoDeficienciaCadastroPage />} />
    </Routes>
);
export default CadastroRouter;