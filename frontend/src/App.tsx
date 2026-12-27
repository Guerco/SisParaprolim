import AppRouter from "./pages/routes";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./api/queryClient";
import Notificacoes from "./notificacoes/Notificacoes";

function App() {
	return <QueryClientProvider client={queryClient}>
		<AppRouter />;
		<Notificacoes />
	</QueryClientProvider>
}

export default App
