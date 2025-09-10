/* eslint-disable @typescript-eslint/no-var-requires */
const jsonServer = require('json-server');
const fs = require('fs');
const path = require('path');

const server = jsonServer.create();

const middlewares = jsonServer.defaults();

server.use(middlewares);

server.use((req, res, next) => {
  const app1Data = JSON.parse(fs.readFileSync(path.join(__dirname + "/json", 'app1.json')));
  const app2Data = JSON.parse(fs.readFileSync(path.join(__dirname + "/json", 'app2.json')));

  const mergedData = {
    ...app1Data,
    ...app2Data
  };

  req.db = jsonServer.router(mergedData).db;
  next();
});

server.use((req, res, next) => {
  const router = jsonServer.router(req.db);
  router(req, res, next);
});


const PORT = 3300;
server.listen(PORT, () => {
  console.log(`JSON Server is running at http://localhost:${PORT}`);
});
