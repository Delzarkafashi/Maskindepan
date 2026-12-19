const API_URL = '/api/machines';

async function request(url, options = {}) {
  const response = await fetch(url, options);
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'API-fel (HTTP ' + response.status + ').');
  }
  return data;
}

export async function getMachines() {
  return request(API_URL);
}


export async function createMachine(machine) {
  return request(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(machine),
  });
}
