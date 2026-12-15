// Vecka 7: frontend och API har samma origin.
const API_URL = '/api/machines';

export async function getMachines() {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error(`Kunde inte hämta maskiner (HTTP ${response.status}).`);
  return response.json();
}
