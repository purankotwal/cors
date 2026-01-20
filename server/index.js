const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get("/data1", (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:5173").json({ message: "This is some data from the server." });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
