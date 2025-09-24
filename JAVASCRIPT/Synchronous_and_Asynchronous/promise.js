let p = new Promise((resolve, reject) => {
    let app = "BMS";
    if (app === "BMS") {
        resolve();
    } else {
        reject(new Error("BMS not found!"));
    }
});

p.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Open BMS");
            resolve();
        }, 2000);
    });
})
.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Select the Movie");
            resolve();
        }, 3000);
    });
})
.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Select Seat");
            resolve();
        }, 5000);
    });
})
.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Ticket Booked");
            resolve();
        }, 1000);
    });
})
.catch((e) => {
    console.log("Error:", e.message);
});
