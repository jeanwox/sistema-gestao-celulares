import { 
    consultarDashboard,
    consultarRelatorioVendas,
    consultarRelatorioEstoque,
    consultarRelatorioDespesas,
    consultarRelatorioDevolucoes
 } from "../services/relatorio.service.js";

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


 // Consultar relatório geral de vendas
export async function consultarRelatorioVendasController(req, res) {
    try {
        const relatorio = await consultarRelatorioVendas();

        return res.status(200).json({
            message: "Relatório de vendas consultado com sucesso.",
            data: relatorio
        });

    } catch (erro) {
        console.error("Erro ao consultar relatório de vendas:", erro);

        return res.status(500).json({
            message: "Erro interno ao consultar relatório de vendas."
        });
    }
}

 // Consultar relatório geral de estoque
export async function consultarRelatorioEstoqueController(req, res) {
    try {
        const relatorio = await consultarRelatorioEstoque();

        return res.status(200).json({
            message: "Relatório de estoque consultado com sucesso.",
            data: relatorio
        });

    } catch (erro) {
        console.error("Erro ao consultar relatório de estoque:", erro);

        return res.status(500).json({
            message: "Erro interno ao consultar relatório de estoque."
        });
    }
}

 // Consultar relatório geral de despesas
export async function consultarRelatorioDespesasController(req, res) {
    try {
        const relatorio = await consultarRelatorioDespesas();

        return res.status(200).json({
            message: "Relatório de despesas consultado com sucesso.",
            data: relatorio
        });

    } catch (erro) {
        console.error("Erro ao consultar relatório de despesas:", erro);

        return res.status(500).json({
            message: "Erro interno ao consultar relatório de despesas."
        });
    }
}

 // Consultar relatório geral de devoluções
export async function consultarRelatorioDevolucoesController(req, res) {
    try {
        const relatorio = await consultarRelatorioDevolucoes();

        return res.status(200).json({
            message: "Relatório de devoluções consultado com sucesso.",
            data: relatorio
        });

    } catch (erro) {
        console.error("Erro ao consultar relatório de devoluções:", erro);

        return res.status(500).json({
            message: "Erro interno ao consultar relatório de devoluções."
        });
    }
}