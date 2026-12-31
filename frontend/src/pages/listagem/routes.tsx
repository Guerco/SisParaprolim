import { Routes, Route } from "react-router"

import AtletaListagemPage from "./AtletaListagemPage";
import CepListagemPage from "./CepListagemPage";
import DeficienciaListagemPage from "./DeficienciaListagemPage";
import ModalidadeListagemPage from "./ModalidadeListagemPage";
import TipoDeficienciaListagemPage from "./TipoDeficienciaListagemPage";
import UserListagemPage from "./UserListagemPage";
import { RotaPermitida } from "../../auth/RotasAcesso";

const ListagemRouter = () => (
    <Routes>
        <Route element={<RotaPermitida pode="professor" />}>
            <Route path="atletas" element={<AtletaListagemPage />} />
        </Route>
        <Route element={<RotaPermitida pode="cadastro" />}>
            <Route path="ceps" element={<CepListagemPage />} />
            <Route path="deficiencias" element={<DeficienciaListagemPage />} />
            <Route path="modalidades" element={<ModalidadeListagemPage />} />
            <Route path="tipos-deficiencias" element={<TipoDeficienciaListagemPage />} />
        </Route>
        <Route element={<RotaPermitida pode="admin" />}>
            <Route path="users" element={<UserListagemPage />} />
        </Route>
    </Routes>
);
export default ListagemRouter;