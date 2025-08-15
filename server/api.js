const express = require('express');
const apiRouter = express.Router();

const minionsRouter = require('./routes/minions');
apiRouter.use('/minions', minionsRouter);

const meetingsRouter = require('./routes/meetings');
apiRouter.use('/meetings', meetingsRouter);


const ideasRouter = require('./routes/ideas');
apiRouter.use('/ideas', ideasRouter);







module.exports = apiRouter;
