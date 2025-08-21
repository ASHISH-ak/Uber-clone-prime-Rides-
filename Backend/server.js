const app = require('./app');
const http = require("http");
const port = process.env.PORT || 3000;
const { initializeSocket } = require('./socket');

const server = http.createServer(app);
initializeSocket(server); // Pass server to socket initialization

server.listen(port, () => {
    console.log(`Server running on port ${port}`);
});