// Vecka 7: frontend och API har samma origin.
const API_URL = '/api/machines';

async function request(path = '', options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: options.body ? { 'Content-Type': 'application/json' } : {},
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    const error = new Error(data.message || `Förfrågan misslyckades (HTTP ${response.status}).`);
    error.status = response.status;
    throw error;
  }
  return response.status === 204 ? null : response.json();
}

export const getMachines = () => request();
export const createMachine = machine => request('', { method: 'POST', body: JSON.stringify(machine) });
export const updateMachine = (id, machine) => request(`/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(machine) });
export const changeMachineStatus = (id, status) => request(`/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ status }) });
export const deleteMachine = id => request(`/${encodeURIComponent(id)}`, { method: 'DELETE' });
