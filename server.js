const express = require('express');
const cors = require('cors');
const axios = require('axios');
const db = require('./db'); // Loads your db.js database pool
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ==========================================
// 1. FETCH POKEMON LIST (FROM POKEAPI)
// ==========================================
app.get('/api/pokemon', async (req, res) => {
  try {
    // Get pagination parameters (defaults to limit=20, offset=0)
    const limit = req.query.limit || 20;
    const offset = req.query.offset || 0;

    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
    
    // Format the list to include the ID and image URL directly
    const pokemonList = response.data.results.map((poke) => {
      // Extract the ID from the URL (e.g., "https://pokeapi.co/api/v2/pokemon/1/")
      const urlParts = poke.url.split('/');
      const id = urlParts[urlParts.length - 2]; 
      
      return {
        id: parseInt(id),
        name: poke.name,
        // High-quality official artwork URL
        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
        url: poke.url
      };
    });

    res.json({
      count: response.data.count,
      results: pokemonList
    });
  } catch (error) {
    console.error("Error fetching Pokemon:", error.message);
    res.status(500).json({ error: "Failed to fetch Pokemon data" });
  }
});

// ==========================================
// 2. ADD A POKEMON TO FAVORITES (POSTGRESQL)
// ==========================================
app.post('/api/favorites', async (req, res) => {
  const { pokemon_id, name, image_url } = req.body;

  // Simple validation block
  if (!pokemon_id || !name || !image_url) {
    return res.status(400).json({ error: "Missing required fields: pokemon_id, name, or image_url" });
  }

  try {
    // ON CONFLICT prevents duplicate entries if the pokemon is already favorited
    const queryText = `
      INSERT INTO favorites (pokemon_id, name, image_url) 
      VALUES ($1, $2, $3) 
      ON CONFLICT (pokemon_id) DO NOTHING
      RETURNING *;
    `;
    
    const result = await db.query(queryText, [pokemon_id, name, image_url]);
    
    // If result rows is empty, it means the ON CONFLICT clause triggered
    if (result.rows.length === 0) {
      return res.status(200).json({ message: `${name} is already in your favorites!` });
    }

    res.status(201).json({ message: `${name} added to favorites!`, data: result.rows[0] });
  } catch (error) {
    console.error("Database error:", error.message);
    res.status(500).json({ error: "Failed to save favorite to database" });
  }
});

// ==========================================
// 3. GET ALL FAVORITE POKEMON (POSTGRESQL)
// ==========================================
app.get('/api/favorites', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM favorites ORDER BY id DESC');
    res.json(result.rows);
  } catch (error) {
    console.error("Database error:", error.message);
    res.status(500).json({ error: "Failed to retrieve favorites" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Test the database connection on startup
db.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ DATABASE CONNECTION ERROR:', err.message);
  } else {
    console.log('✅ DATABASE CONNECTED SUCCESSFULLY:', res.rows[0].now);
  }
});


// Add this line to print out the settings Node is sending to Postgres
console.log("Checking DB Config Options:", db.options);

// Test the database connection on startup
db.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ DATABASE CONNECTION ERROR:', err.message);
  } else {
    console.log('✅ DATABASE CONNECTED SUCCESSFULLY:', res.rows[0].now);
  }
});