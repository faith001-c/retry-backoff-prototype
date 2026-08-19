   // Retry/backoff prototype
   // Goal: retry a failing async operation with increasing wait time between attempts
function wait(milliseconds) {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}
async function testWait() {
  console.log("The wait is starting");

  await wait(1000);

  console.log("The wait is finished");
}

testWait();
