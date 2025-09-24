let stock = {
  coffee: ["cold coffee", "Esspresso", "Latte"],
  sugar: ["white", "brown"],
  cup: ["L", "M", "S"],
};

let Order = (coffee_name, call_prepare) => {
  setTimeout(() => {
    console.log(`${stock.coffee[coffee_name]} was selected by customer!!!`);
    call_prepare();
  }, 2000);
  console.log("order placed, start preparation");
}

let prepare = () => {
  setTimeout(() => {
    console.log("Preparation started");
    setTimeout(() => {
      console.log("Add milk and coffee powder");
      setTimeout(() => {
        console.log(`${stock.sugar[1]} was selected add it`);
        setTimeout(() => {
          console.log("Then boil and filter");
          setTimeout(() => {
            console.log(`${stock.cup[0]} was selected add it`);
            setTimeout(() => {
              console.log("Coffee Served");
            }, 1000);
          }, 2000);
        }, 2000);
      }, 2000);
    }, 3000);
  }, 0);
}

Order(1, prepare);
