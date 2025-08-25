const express = require("express")
const app = express()
const PORT = 5050
const Database = require("../backend/configuration/Database")
Database()
const CompanyRoutes = require("../backend/routes/CompanyInfoRoutes")
const Cors = require("cors")
app.use(Cors())
app.use(express.json())
app.use(CompanyRoutes)
app.listen(PORT, () => {
    console.log(`PORT ${PORT}`)
})

