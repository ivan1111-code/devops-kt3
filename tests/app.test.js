const { createServer } = require('../app');

let server;
let baseUrl;

beforeAll(async () => {
    server = createServer();
    await new Promise((resolve) => server.listen(0, resolve));
    const { port } = server.address();
    baseUrl = `http://127.0.0.1:${port}`;
});

afterAll(async () => {
    await new Promise((resolve) => server.close(resolve));
});

describe('KT3 App', () => {
    test('GET / возвращает 200 и строку "KT3 App"', async () => {
        const res = await fetch(`${baseUrl}/`);

        expect(res.status).toBe(200);
        expect(res.headers.get('content-type')).toContain('text/plain');

        const body = await res.text();
        expect(body).toBe('KT3 App');
    });

    test('GET /health возвращает 200 и JSON { status: "ok" }', async () => {
        const res = await fetch(`${baseUrl}/health`);
        expect(res.status).toBe(200);

        expect(res.headers.get('content-type')).toContain('application/json');

        const body = await res.json();
        expect(body).toEqual({ status: 'ok' });
    });

    test('неизвестный маршрут возвращает 404', async () => {
        const res = await fetch(`${baseUrl}/nope`);

        expect(res.status).toBe(404);

        const body = await res.text();
        expect(body).toBe('Not Found');
    });

    test('POST / не поддерживается и возвращает 404', async () => {
        const res = await fetch(`${baseUrl}/`, { method: 'POST' });

        expect(res.status).toBe(404);
    });
});