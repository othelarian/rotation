const express = require('express');
const port = 5001

const app = express();
app.use(express.static('./src'));
app.get('/', (_req, res) => res.render('roller'));
app.listen(port, () => console.log(`Listening on port ${port}`));

