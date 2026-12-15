
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = http.createServer((req, res) => {

    const filePath = path.join(__dirname, 'app', 'index.html');

    fs.readFile(filePath, (error, content) => {

        if (error) {
            res.writeHead(500);
            res.end('Application could not be loaded');
            return;
        }

        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end(content);
    });

});

server.listen(3000, '127.0.0.1', () => {
    console.log('Demo application running at http://127.0.0.1:3000');
});
