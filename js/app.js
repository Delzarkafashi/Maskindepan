function countAvailable(machineList) {
  let count = 0;

  for (const machine of machineList) {
    if (machine.status === 'available') {
      count = count + 1;
    }
  }

  return count;
}

console.log('Antal tillgängliga maskiner:', countAvailable(machines));
