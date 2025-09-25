const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = 3000;


// Connexion PostgreSQL
const pool = new Pool({
    user: 'postgres',
    host: 'db',
    database: 'mydb',
    password: 'mypassword',
    port: 5432
});

app.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');
        res.send(`✅ API Node.js fonctionne ! \nHeure PostgreSQL : ${result.rows[0].now}`);

    } catch (err) {
        console.error(err);
        res.status(500).send('Erreur de connexion à PostgreSQL');
    };
});

app.listen(port, ()=>{
    console.log(`🚀 Serveur Node.js en écoute sur le port ${port}`);
})