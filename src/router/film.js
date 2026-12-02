import express, { Router } from "express"
import "dotenv/config";
import { conn } from "../database/conf.bd.js"

const film = Router()

film.get("/catalogos", (req, res)=>{
    const show =`
    SELECT * FROM filmes
`
    conn.query(show,
    (err, result)=>{
        if (err){
            return res.json(err.message)
        }
        res.json({result})
    })
})  

film.post("/catalogar", (req, res)=>{
    const {nome, classificação, dimensão} = req.body;

    const put =`
    INSERT INTO filmes (nome, classficao, dimensao)
    VALUES (?, ?, ?)
`
    conn.query(put, [nome, classificação, dimensão],
    (err, result)=>{
        if (err){
            return res.json(err.message)
        }
        res.json(`Filme ${nome} adicionado com sucesso`)
    })
})

film.delete("/excluir", (req, res)=>{
    const {nome} = req.body;

    const out =`
    DELETE FROM filmes
    WHERE nome = ?
`

    conn.query(out, [nome],
    (err, result)=>{
        if (err){
            return res.json(err.message)
        }
        res.json(`Filme ${nome} excluído com sucesso`)
    })
})

film.put("/atualizar", (req, res)=>{
    const {nome, classificacao, dimensao, id} = req.body;

    const update =`
    UPDATE filmes
    SET nome = ?, classficao = ?, dimensao = ?
    WHERE id = ?
`

    conn.query(update, [nome, classificacao, dimensao, id],
    (err, result)=>{
        if (err){
            return res.json(err.message)
        }
        res.json("Filme atualizado com sucesso")
    })
})

export {film}