import express from 'express';
import fileRoutesConfig from './config/fileroutes.cjs';
import routes from './routes.js';
import cors from 'cors';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/product-file', fileRoutesConfig);
app.use('/category-file', fileRoutesConfig);

app.use(cors());

app.use(routes);

export default app;
