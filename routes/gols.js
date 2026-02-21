import { Router } from "express";
import connection from "../connection.js";

/**
 * Vou criar aqui todas as rotas para Gols
 * GET    /gols
 * POST   /gols
 * PATCH  /gols/:id
 * DELETE /gols/:id
 */

const golsRoutes = Router()

golsRoutes.get('/', async (req, res) => {
    const [results] = await connection.query(
        'SELECT * FROM goal_details;'
    )

    res.json(results)
})

golsRoutes.get('/:id', async (req, res) => {
    const params = req.params;

    const [results] = await connection.query(
        `
            SELECT * FROM goal_details
            WHERE goal_id = ${params.id}
        `
    )

    res.json(results)
})

golsRoutes.post('/', async (req, res) => {
    const body = req.body;
    
    if (body.goal_time > 120 || body.goal_time < 0) {
        res.status(400)
        res.json({ message: "Gol inválido" })
        return
    }

    const query = `
        INSERT INTO goal_details 
            (match_no, player_id, team_id, goal_time, goal_half)
        VALUES
            (
                ${body.match_no},
                ${body.player_id},
                ${body.team_id},
                ${body.goal_time},
                ${body.goal_half}
            )
    `

    const [results] = await connection.query(query)

    res.json(results)
})

export default golsRoutes;
