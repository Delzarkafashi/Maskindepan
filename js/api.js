export async function getMachines() {
  const response = await fetch('assets/data/machines.json');
  if (!response.ok) throw new Error('Kunde inte läsa JSON-filen (HTTP ' + response.status + ').');
  return response.json();
}
