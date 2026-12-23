import {
    listarGarantias,
    consultarGarantiaPorImei,
    listarGarantiasProximasVencimento
} from "../services/garantia.service.js";

// Listar todas as garantias
export async function listarGarantiasController(req, res) {
    try {
        const garantias = await listarGarantias();

        return res.status(200).json({
            message: "Garantias consultadas com sucesso.",
            total: garantias.length,
            data: garantias
        });

    } catch (erro) {
        console.error("Erro ao listar garantias:", erro);

        return res.status(500).json({
            message: "Erro interno ao consultar garantias."
        });
    }
}

// Consultar garantia pelo IMEI
export async function consultarGarantiaPorImeiController(req, res) {
    const { imei } = req.params;

    try {
        const garantia = await consultarGarantiaPorImei(imei);

        return res.status(200).json({
            message: "Garantia consultada com sucesso.",
            data: garantia
        });

    } catch (erro) {
        if (erro.code === "GARANTIA_NAO_ENCONTRADA") {
            return res.status(404).json({
                message: erro.message
            });
        }

        console.error("Erro ao consultar garantia pelo IMEI:", erro);

        return res.status(500).json({
            message: "Erro interno ao consultar garantia."
        });
    }
}

// Listar garantias próximas do vencimento
export async function listarGarantiasProximasVencimentoController(req, res) {
    try {
        const garantias = await listarGarantiasProximasVencimento();

        return res.status(200).json({
            message: "Garantias próximas do vencimento consultadas com sucesso.",
            total: garantias.length,
            diasAntecedencia: 30,
            data: garantias
        });

    } catch (erro) {
        console.error(
            "Erro ao listar garantias próximas do vencimento:",
            erro
        );

        return res.status(500).json({
            message: "Erro interno ao consultar garantias próximas do vencimento."
        });
    }
}