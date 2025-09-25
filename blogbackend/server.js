const express = require('express');
const app = express();
app.use(express.json());
const dbo = require('./db');
const postRoutes = require('./routes/posts');
const PORT = process.env.PORT || 8000;
dbo.getDatabase();

//use routes
app.use('/api/posts', postRoutes);

app.listen(PORT,()=> console.log(`Server started ${PORT}`))