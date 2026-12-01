const { createServer } = require('./app');

const PORT = process.env.PORT || 3000;

if (require.main === module) {
    const server = createServer();
    server.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}

module.exports = { createServer };