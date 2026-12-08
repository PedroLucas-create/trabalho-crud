<<<<<<< HEAD
import { Router } from "express";
import { conn } from "../database/conf.bd.js";

const sessaoRouter = Router();

sessaoRouter.post("/adicioneSessao", (req, res) => {
    const { hora, assentos, sala } = req.body;
    const regex = /^([01]\d|2[0-3]):[0-5]\d$/;

    if (sala > 12 || sala < 1) {
        res.json({
            resultado: "sala não existe"
        });
        return;
    }

    if (assentos != 200 && assentos != 100) {
        res.json({
            resultado: "não existe sessão/sala com essa quantidade de assentos"
        });
        return;
    }

    if (regex.test(hora)) {
        conn.query(
            `INSERT INTO sessões (horário, assentos, sala) VALUES ('${hora}', ${assentos}, ${sala})`,
            (err, _result) => {
                if (err) {
                    console.log("erro ao adicionar sessão");
                } else {
                    res.json({
                        resultado: "sessão inserida com sucesso"
                    });
                }
            }
        );
    } else {
        res.json({
            erro: "hora inválida"
        });
    }
});

sessaoRouter.get("/sessoes", (req, res) => {
    conn.query(
        `SELECT * FROM sessões`,
        (err, result) => {
            if (err) {
                console.log("erro ao buscar sessões");
            }

            res.json(result);
        }
    );
});

=======
import { Router } from "express";
import { conn } from "../database/conf.bd.js";

const sessaoRouter = Router();

sessaoRouter.post("/adicioneSessao", (req, res) => {
    const { hora, assentos, sala } = req.body;
    const regex = /^([01]\d|2[0-3]):[0-5]\d$/;

    if (sala > 12 || sala < 1) {
        res.json({
            resultado: "sala não existe"
        });
        return;
    }

    if (assentos != 200 && assentos != 100) {
        res.json({
            resultado: "não existe sessão/sala com essa quantidade de assentos"
        });
        return;
    }

    if (regex.test(hora)) {
        conn.query(
            `INSERT INTO sessões (horário, assentos, sala) VALUES ('${hora}', ${assentos}, ${sala})`,
            (err, _result) => {
                if (err) {
                    console.log("erro ao adicionar sessão");
                } else {
                    res.json({
                        resultado: "sessão inserida com sucesso"
                    });
                }
            }
        );
    } else {
        res.json({
            erro: "hora inválida"
        });
    }
});

sessaoRouter.get("/sessoes", (req, res) => {
    conn.query(
        `SELECT * FROM sessões`,
        (err, result) => {
            if (err) {
                console.log("erro ao buscar sessões");
            }

            res.json(result);
        }
    );
});

>>>>>>> 47a57395cf53580653357268d40c09e8b7df8b2d
export { sessaoRouter };