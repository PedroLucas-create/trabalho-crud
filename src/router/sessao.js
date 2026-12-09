import { Router } from "express";
import { conn } from "../database/conf.bd.js";

const sessaoRouter = Router();

sessaoRouter.post("/adicioneSessao", (req, res) => {
    const { hora, assentos, sala } = req.body;
    const regex = /^([01]\d|2[0-3]):[0-5]\d$/;

    if (!hora || !regex.test(hora)) {
        return res.status(400).json({
            erro: "hora inválida"
        });
    }

    if (!Number.isInteger(Number(sala)) || Number(sala) < 1 || Number(sala) > 12) {
        return res.status(400).json({
            resultado: "sala não existe"
        });
    }

    const quantidadeAssentos = Number(assentos);
    if (quantidadeAssentos !== 200 && quantidadeAssentos !== 100) {
        return res.status(400).json({
            resultado: "não existe sessão/sala com essa quantidade de assentos"
        });
    }

    conn.query(
        "INSERT INTO sessões (horário, assentos, sala) VALUES (?, ?, ?)",
        [hora, quantidadeAssentos, Number(sala)],
        (err, result) => {
            if (err) {
                console.error("erro ao adicionar sessão:", err);
                return res.status(500).json({
                    resultado: "erro ao inserir sessao nova"
                });
            }

            return res.status(201).json({
                resultado: `sessão inserida com sucesso seu id é ${result.insertId}`
            });
        }
    );
});

sessaoRouter.get("/mostrarsessao", (req, res) => {
    conn.query("SELECT * FROM sessões", (err, result) => {
        if (err) {
            console.error("erro ao listar sessões:", err);
            return res.status(500).json({
                resultado: "erro ao listar sessões"
            });
        }

        return res.json({ result });
    });
});

sessaoRouter.delete("/deleteSessao", (req, res) => {
    const { id } = req.body;
    if (!Number.isInteger(Number(id)) || Number(id) < 1) {
        return res.status(400).json({
            resultado: "id inválido"
        });
    }

    conn.query("DELETE FROM sessões WHERE id = ?", [Number(id)], (err, result) => {
        if (err) {
            console.error("erro ao deletar sessão:", err);
            return res.status(500).json({
                resultado: "erro ao deletar sessão"
            });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({
                resultado: "sessão não encontrada"
            });
        }

        return res.json({
            resultado: "deletado com sucesso"
        });
    });
});

sessaoRouter.put("/mudarIngre", (req, res) => {
    const { id, hora, assentos, sala } = req.body;
    const regex = /^([01]\d|2[0-3]):[0-5]\d$/;

    if (!Number.isInteger(Number(id)) || Number(id) < 1) {
        return res.status(400).json({ resultado: "id inválido" });
    }
    if (!hora || !regex.test(hora)) {
        return res.status(400).json({ erro: "hora inválida" });
    }
    if (!Number.isInteger(Number(sala)) || Number(sala) < 1 || Number(sala) > 12) {
        return res.status(400).json({ resultado: "sala não existe" });
    }

    const quantidadeAssentos = Number(assentos);
    if (quantidadeAssentos !== 200 && quantidadeAssentos !== 100) {
        return res.status(400).json({
            resultado: "não existe sessão/sala com essa quantidade de assentos"
        });
    }

    conn.query(
        "UPDATE sessões SET horário = ?, assentos = ?, sala = ? WHERE id = ?",
        [hora, quantidadeAssentos, Number(sala), Number(id)],
        (err, result) => {
            if (err) {
                console.error("erro ao atualizar sessao:", err);
                return res.status(500).json({
                    resultado: "erro ao atualizar sessão"
                });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({
                    resultado: "sessão não encontrada"
                });
            }

            return res.json({
                resultado: "atualizado com sucesso"
            });
        }
    );
});

export { sessaoRouter };