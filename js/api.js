import { validateMachine, validateMachines } from "./machines.js";

// Vecka 7: frontend och API har samma origin.
const API_URL = "/api/machines";

async function request(path = "", options = {}) {
  try {
    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      signal: AbortSignal.timeout(10000),
      headers: options.body ? { "Content-Type": "application/json" } : {},
    });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      const message =
        typeof data?.message === "string"
          ? data.message.slice(0, 300)
          : `Förfrågan misslyckades (HTTP ${response.status}).`;
      const error = new Error(message);
      error.status = response.status;
      throw error;
    }
    return response.status === 204 ? null : await response.json();
  } catch (error) {
    if (error.name === "TimeoutError" || error.name === "AbortError")
      throw new Error("Servern svarade inte i tid. Försök igen.");
    if (error instanceof TypeError)
      throw new Error(
        "Kunde inte nå servern. Kontrollera anslutningen och försök igen.",
      );
    if (error instanceof SyntaxError)
      throw new Error("Serverns svar var inte giltig JSON.");
    throw error;
  }
}

export const getMachines = async () => validateMachines(await request());
export const createMachine = async (machine) =>
  validateMachine(
    await request("", { method: "POST", body: JSON.stringify(machine) }),
  );
export const updateMachine = async (id, machine) =>
  validateMachine(
    await request(`/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify(machine),
    }),
  );
export const changeMachineStatus = async (id, status) =>
  validateMachine(
    await request(`/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
  );
export const deleteMachine = (id) =>
  request(`/${encodeURIComponent(id)}`, { method: "DELETE" });
