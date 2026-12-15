const API_URL = '/api/machines';

async function request(url, options = {}) {
  const response = await fetch(url, options);
  if (response.status === 204) return null;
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

export async function updateMachine(id, machine) {
  return request(API_URL + '/' + encodeURIComponent(id), {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(machine),
  });
}

export async function changeMachineStatus(id, status) {
  return request(API_URL + '/' + encodeURIComponent(id), {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
}

export async function deleteMachine(id) {
  return request(API_URL + '/' + encodeURIComponent(id), { method: 'DELETE' });
}
