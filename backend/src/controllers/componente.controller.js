import { listarComponentes } from "../services/componente.service.js";

export async function buscarComponentes(req, res) {
    try {
        const componentes = await listarComponentes();

        return res.status(200).json({
            data: componentes
        });

    } catch (erro) {
        console.error("Erro ao listar componentes:", erro);

        return res.status(500).json({
            message: "Erro interno ao listar componentes."
        });
    }
}