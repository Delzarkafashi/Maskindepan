// Vecka 4: öppna webbläsarens konsol och följ hur datan bearbetas.
function countByStatus(machineList, status) {
  let count = 0;
  for (const machine of machineList) {
    if (machine.status === status) count += 1;
  }
  return count;
}

function describeMachine(machine) {
  return `${machine.name} (${machine.type}) – ${statusLabels[machine.status]}`;
}

console.table(machines);
for (const machine of machines) console.log(describeMachine(machine));
console.log(`Tillgängliga maskiner: ${countByStatus(machines, 'available')}`);
