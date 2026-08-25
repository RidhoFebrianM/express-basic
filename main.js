const express = require("express");
cons app = express();


app.get("/", (req, res) =>{
    res.send("hello word");
})

app.listen(3001, () => {console.log("Server is running on port 3001");
});