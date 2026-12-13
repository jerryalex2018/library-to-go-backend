require('dotenv').config();
const express = require('express')
const membersRoutes = require('./src/routes/members.routes')
const errorHandler = require('./src/middleware/errorHandler')

const app = express();
app.use(express.json());

app.use('/members', membersRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));

