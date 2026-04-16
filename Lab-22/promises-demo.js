// Function that returns a Promise
function fetchData(id) {
    return new Promise((resolve, reject) => {
        console.log(`Fetching data for ID: ${id}...`);

        // Simulate async operation (e.g., database or API call)
        setTimeout(() => {
            if (id > 0) {
                resolve({ id, name: `User ${id}`, status: 'active' });
            } else {
                reject(new Error('Invalid ID: must be greater than 0'));
            }
        }, 1000);
    });
}

// Using the Promise
fetchData(3)
    .then(user => {
        console.log('Success:', user);
        return fetchData(0); // Trigger error
    })
    .then(user => {
        // This will not run
        console.log('Second success:', user);
    })
    .catch(err => {
        console.error('Caught error:', err.message);
        return fetchData(2); // Recover from error
    })
    .then(user => {
        console.log('Recovered with:', user);
    })
    .finally(() => {
        console.log('Promise chain completed.');
    });