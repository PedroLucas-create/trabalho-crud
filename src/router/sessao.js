import { Router } from "express";
import { conn } from "../database/conf.bd.js"

const sessaoRouter = Router()

sessaoRouter.post("/adicioneSessao", (req, res)=>{
    const{hora, assentos, sala} = req.body
    const regex = /^([01]\d|2[0-3]):[0-5]\d$/

    if(sala>12 || sala<1){
        res.json({
            resultado: "sala não existe"
        })
        return
    }

    if(assentos!=200 && assentos!=100){
        res.json({
            resultado: "não existe sessão/sala com essa quantidade de assentos"
        })
        return
    }
    if(regex.test(hora)){
        conn.query(`insert into sessões (horário, assentos, sala) values ('${hora}',${assentos}, ${sala})`,  (err, result)=>{
            if(err){
                console.log("erro ao adicionar sessão")
                res.json({
                    resultado: "erro ao inserir sessao nova"
                })
            }else{
                res.json({
                    resultado: "sessão inserida com sucesso"
                })
            }
        }
)}
    else{
        res.json({
            erro: "hora inválida"
        })
    }
})

sessaoRouter.get("/mostrarsessao", (req, res)=>{
    const mostrar = `SELECT * FROM sessões`
    conn.query(mostrar,
        (err, result)=>{
            if(err){
            return res.json(err.message)
        }
        res.json({result})
        }
    )
})

export {sessaoRouter}