const express = require("express");
const mysql = require("mysql2");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

const db = mysql.createConnection({
    host: "db-container",
    user: "root",
    password: "root",
    database: "contactsDB"
});

// Route GET : liste contacts
app.get("/contacts", (req, res) => {
    db.query("SELECT * FROM contacts", (err, rows) => {
        if (err) return res.status(500).json(err);
        res.json(rows);
    });
});

// Route POST : ajouter un contact
app.post("/add", (req, res) => {
    const { prenom, nom, email } = req.body;
    db.query("INSERT INTO contacts (prenom, nom, email) VALUES (?, ?, ?)",
        [prenom, nom, email],
        (err) => {
            if (err) return res.status(500).json(err);
            res.redirect("/");
        }
    );
});

// Route DELETE : supprimer un contact
app.delete("/delete/:id", (req, res) => {
    const id = req.params.id;
    db.query("DELETE FROM contacts WHERE id = ?", [id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "deleted" });
    });
});

app.listen(4000, () => console.log("Frontend running on port 4000"));
