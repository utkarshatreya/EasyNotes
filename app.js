const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

const filePath = path.join(__dirname, "data", "notes.json");

// Get All Notes
app.get("/notes", (req, res) => {
    if (!fs.existsSync(filePath)) {
        return res.json([]);
    }

    const data = fs.readFileSync(filePath);
    res.json(JSON.parse(data));
});

// Add Note
app.post("/add-note", (req, res) => {

    const { date, note } = req.body;

    let notes = [];

    if (fs.existsSync(filePath)) {
        notes = JSON.parse(fs.readFileSync(filePath));
    }

    notes.push({
        id: Date.now(),
        date,
        note
    });

    fs.writeFileSync(filePath, JSON.stringify(notes, null, 2));

    res.json({message:"Added"});
});

// Delete Note
app.delete("/delete/:id", (req,res)=>{

    const id = Number(req.params.id);

    let notes = JSON.parse(fs.readFileSync(filePath));

    notes = notes.filter(n=>n.id!==id);

    fs.writeFileSync(filePath,JSON.stringify(notes,null,2));

    res.json({message:"Deleted"});

});

app.listen(PORT,()=>{
    console.log("Server Running...");
});