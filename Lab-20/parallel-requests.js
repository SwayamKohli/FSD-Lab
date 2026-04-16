const http = require('http');

function makeRequest(host, path, port = 80) {
    return new Promise((resolve, reject) => {
        const options = { host, path, port, method: 'GET' };
        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve({
                statusCode: res.statusCode,
                host,
                path
            }));
        });
        req.on('error', reject);
        req.setTimeout(5000, () => {
            req.destroy();
            reject(new Error(`Request to ${host} timed out`));
        });
        req.end();
    });
}

async function runParallelRequests() {
    const requests = [
        makeRequest('jsonplaceholder.typicode.com', '/posts/1'),
        makeRequest('jsonplaceholder.typicode.com', '/users/1'),
        makeRequest('jsonplaceholder.typicode.com', '/todos/1')
    ];

    try {
        const results = await Promise.all(requests);
        console.log('All requests completed:');
        results.forEach(result => {
            console.log(`- ${result.host}${result.path} → Status: ${result.statusCode}`);
        });
    } catch (error) {
        console.error('Error in one or more requests:', error.message);
    }
}

runParallelRequests();