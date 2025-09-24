// Async Await
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function BookTicket() {
  // 1. Open BMS – 2s
  await wait(2000);
  console.log("Open BMS");

  // 2. Select the Movie – 3s
  await wait(3000);
  console.log("Select the Movie");

  // 3. Select Seat – 5s
  await wait(5000);
  console.log("Select Seat");

  // 4. Book the tickets – 1s
  await wait(1000);
  console.log("Tickets Booked");
}

BookTicket();
