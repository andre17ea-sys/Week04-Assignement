import express from "express"; // Framework-ul server
import cors from "cors"; //  client-server cross-origin communication
import dotenv from "dotenv"; // read var from  .env
import pg from "pg"; //SQL client for Node.js

const app = express();

//setup middlaware

app.use(express.json());

dotenv.config();

app.use(cors());

const db = new pg.Pool({
  //setup database
  connectionString: process.env.DB_CONN,
});

// GET // returnez toate mesajele din tabelul 'guestbook'

app.get("/", (req, res) => {
  res.status(200).json(`You're looking at the root route.`);
});

// GET + hadle potential errors // pentru a prelua toate mesajele din guestbook

app.get("/review", async (req, res) => {
  try {
    const result = await db.query(`SELECT * FROM review`);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

// POST + errors // pentru a adăuga un mesaj nou în guestbook

app.post("/review", async (req, res) => {
  const { name, message } = req.body;

  try {
    await db.query("INSERT INTO review (name, message) VALUES ($1, $2)", [
      name,
      message,
    ]);
    res.status(201).json({ status: "Review added to database" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(8080, () => {
  console.log("Server started on http://localhost:8080");
});
