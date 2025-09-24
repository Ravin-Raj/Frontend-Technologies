try {
  let num = 10;
  console.log(num.toUpperCase());
} catch (err) {
  console.log("Error caught:", err.message);
} finally {
  console.log("Execution finished");
}


function divide(a, b) {
  try {
    if (b === 0) {
      throw new Error("Division by zero is not allowed!");
    }
    console.log(`Result: ${a / b}`);
  } catch (err) {
    console.log("Error caught:", err.message);
  } finally {
    console.log("Execution finished (finally block).");
  }
}

divide(10, 2);
divide(8, 0);
