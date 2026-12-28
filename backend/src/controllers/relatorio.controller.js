import { consultarDashboard } from "../services/relatorio.service.js";

// Consultar os indicadores gerais do dashboard
export async function consultarDashboardController(req, res) {
    try {
        const dashboard = await consultarDashboard();

        return res.status(200).json({
            message: "Dashboard consultado com sucesso.",
            data: dashboard
        });

    } catch (erro) {
        console.error("Erro ao consultar dashboard:", erro);

        return res.status(500).json({
            message: "Erro interno ao consultar dashboard."
        });
    }
}