import app from './app.js';
import { env } from './config/env';

const port = env.port;

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
