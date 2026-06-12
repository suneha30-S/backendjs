let mainBody = document.querySelector("body");
let mainContainer = document.querySelector(".container");
let OrderContainer = document.querySelector(".order");
let tabNavigation = document.querySelector(".navigation");
let button = document.createElement("button");
let button2 = document.createElement("button");
let loader = document.createElement("h1");
loader.innerText = "Loading Data...";
loader.style.color="cadetblue";

let addBtn = document.createElement("button");
addBtn.innerText = "Add Student";
addBtn.style.display = "none";

let form = document.createElement("form");
form.style.display = "none";
form.innerHTML = `
<input type="text" id="name" placeholder="StudentName">
<input type="text" id="id" placeholder="student Id">
<input type="text" id="class" placeholder="Class">
<input type="number" id="mathsM" placeholder="MathsMarks">
<input type="number" id="engM" placeholder="engMarks">
<input type="number" id="sciM" placeholder="sciMarks">
<button type="submit">Submit</button>
`;
mainBody.appendChild(form);

addBtn.addEventListener("click", () => {
  form.style.display = "block";
});

form.addEventListener("submit", async(e) => {
  e.preventDefault();
  let math = Number(document.getElementById("mathsM").value);
  // console.log(math);
  let english = Number(document.getElementById("engM").value);
  // console.log(english);
  let science = Number(document.getElementById("sciM").value);
  //  console.log(science)
  let totalMarks = math + english + science;
  let percentage = (totalMarks / 300) * 100;

  // console.log(totalMarks  , percentage);

  let student = {
    id:document.getElementById("id").value,
    name: document.getElementById("name").value,
    class: document.getElementById("class").value,
    subjects: [
      {
        name: "Math",
        marksobtained: math,
        totalmarks: 100,
      },
      {
        name: "English",
        marksobtained: english,
        totalmarks: 100,
      },
      {
        name: "Science",
        marksobtained: science,
        totalmarks: 100,
      },
    ],
  };

 await fetch("http://localhost:3000/students", {
  method:"POST",
  headers: {
    "Content-Type":"application/json"
  },
  body:JSON.stringify(student)
 });
 console.log(student)
});

mainContainer.innerHTML = "";
OrderContainer.innerHTML = "";

loader.style.display = "block";
button.addEventListener("click", async () => {
  button2.style.display="none"
  OrderContainer.innerText = "";
  loader.style.display = "block";
  button.disabled = true;
  button2.disabled = false;
  try {
    let stuData = await fetch(
      "http://localhost:3000/students/result",
    );
    let resolveData = await stuData.json();
    loader.style.display = "none";

    addBtn.style.display = "block";
    button2.style.display="block";
    let studentsData = resolveData;
    // console.log(studentsData);
    let percentageArr = [];
    let arr = [];
    let englishArr = [];
    let sciArr = [];
    let MathsMarks = [];
    let tMarks;
    let overallMarks;
    studentsData.forEach((std) => {
      let studentsName = std.name;
      let subjectOfStudnets = std.subjects;
      let marks;
      let engMarks;
      let sciMarks;
      let totalpercentage;
      let totalMarkss = 0;
      for (let subjects of subjectOfStudnets) {
        let obtainedMarks = subjects.marksobtained;
        // console.log(obtainedMarks)
        totalMarkss += obtainedMarks;
        subjectOfStudnets.forEach((stud) => {
          if (stud.name === "Math") {
            marks = stud.marksobtained;
          }
          if (stud.name === "English") {
            engMarks = stud.marksobtained;
          }
          if (stud.name === "Science") {
            sciMarks = stud.marksobtained;
          }
          tMarks = stud.totalmarks * subjectOfStudnets.length;
          overallMarks = stud.totalmarks;
        });
      }
      // console.log(subjectOfStudnets)
      //science Marks :
      sciArr.push(sciMarks);
      studentsData.forEach((item, index) => {
        if (sciArr[index] === undefined || sciArr[index] === "") {
          item.scienceMarksOfStudents = 0;
        } else {
          item.scienceMarksOfStudents = sciArr[index];
        }
      });
      //english marks
      englishArr.push(engMarks);
      studentsData.forEach((item, index) => {
        if (englishArr[index] === undefined || englishArr[index] === "") {
          item.EnglishMarksOfStd = 0;
        } else {
          item.EnglishMarksOfStd = englishArr[index];
        }
      });
      //Maths Marks:
      MathsMarks.push(marks);
      studentsData.forEach((item, index) => {
        item.MathsMarksOfStd = MathsMarks[index];
      });
      //totalMarks :
      arr.push(totalMarkss);
      studentsData.forEach((item, index) => {
        item.TotalMarksOfStudents = arr[index];
      });
    });

    // console.log(overallMarks,"hiii");
    // highestMarks:
    let highestMarks = arr[0];
    for (let i = 0; i < arr.length; i++) {
      if (highestMarks < arr[i]) {
        highestMarks = arr[i];
      }
    }
    //highest percentage:
    let highestPercentage = percentageArr[0];
    for (let i = 0; i < percentageArr.length; i++) {
      if (highestPercentage < percentageArr[i]) {
        highestPercentage = percentageArr[i];
      }
    }
    //percenatge:
    arr.forEach((item) => {
      let totalper = (item / tMarks) * 100;
      percentageArr.push(totalper);
    });
    studentsData.forEach((item, index) => {
      item.TotalPercentageOfStd = percentageArr[index];
    });
    //table:
    let table = document.createElement("table");
    table.style.width = "50%";
    table.style.margin = "20px auto";

    let thead = document.createElement("thead");
    let headerRow = document.createElement("tr");
    let headings = [
      "StdName",
      "TotalMarks",
      "overAllPercentage",
      "MathsMarks",
      "EngMarks",
      "SciMarks",
    ];

    headings.forEach((heading) => {
      let th = document.createElement("th");
      th.innerText = heading;
      th.style.margin = "20%";
      th.style.width = "20px";
      th.style.border = "1px solid black";
      th.style.padding = "10px";
      th.style.backgroundColor = "black";
      th.style.color = "white";
      headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);
    table.appendChild(thead);
    
    let tbody = document.createElement("tbody");
    studentsData.forEach((student) => {
      let row = document.createElement("tr");

      let nameTd = document.createElement("td");
      nameTd.innerText = student.name;
      
      let totalMarksTd = document.createElement("td");
      totalMarksTd.innerText = `${student.TotalMarksOfStudents}/${tMarks}`;

      let percentageTd = document.createElement("td");
      percentageTd.innerText = student.TotalPercentageOfStd.toFixed(2);
      // console.log(percentageTd)

      let mathsTd = document.createElement("td");
      mathsTd.innerText = `${student.MathsMarksOfStd}/${overallMarks}`;

      let englishTd = document.createElement("td");
      englishTd.innerText = `${student.EnglishMarksOfStd}/${overallMarks}`;

      let sciTd = document.createElement("td");
      sciTd.innerText = `${student.scienceMarksOfStudents}/${overallMarks}`;
      row.appendChild(nameTd);
      row.appendChild(totalMarksTd);
      row.appendChild(percentageTd);
      row.appendChild(mathsTd);
      row.appendChild(englishTd);
      row.appendChild(sciTd);
      
      tbody.appendChild(row);
      table.appendChild(tbody);
    });

    mainContainer.appendChild(table);
    
    if (!document.body.contains(addBtn)) {
      document.body.appendChild(addBtn);
    }
    let allTdTag = document.querySelectorAll("td");
    allTdTag.forEach((tag) => {
      tag.style.textAlign = "center";
      tag.style.border = "2px solid black";
      tag.style.padding = "6px";
    });
  } catch (error) {
    console.error(error);
  }
});

button.innerText = "Student-Data";
button.style.width = "120px";
button.style.height = "26px";
button.style.backgroundColor = "lightgrey";
button.style.color = "black";
button.style.cursor = "pointer";
button.className = "active-tab stdData";

loader.style.display = "none";


// inputDiv.insertAdjacentElement("afterbegin", table)

let inputfield  = document.createElement("input");
inputfield.placeholder="Enter Customer Id";
inputfield.id="input";
inputfield.style.cssText="width: fit-content;height: 25px;background-color: white; border-color:lightblue"

let searchBtn = document.createElement("button");
searchBtn.innerText="Search";
searchBtn.style.cssText=" width: 119px ;height: 32px; align-content :center ; background-color:lightblue ;";

let inputDiv = document.createElement("div");
inputDiv.style.cssText="display:flex; ";
inputDiv.append(inputfield , searchBtn);
mainBody.append(inputDiv)
inputDiv.style.display="none";

searchBtn.addEventListener("click",()=>{
   let inputValue  = document.getElementById("input").value;
  //  console.log(inputValue)
getOrderDataOfCustomer(inputValue);
})

button2.addEventListener("click", () => {
  inputDiv.style.display="block";
  button2.disabled = true;
  button.disabled = false;
  getOrderDataOfCustomer();
})

  async function getOrderDataOfCustomer(inputValue){
  mainContainer.innerText = "";
  try {
    loader.style.display = "block";
    
    let orderData = await fetch(`http://localhost:3000/ordershistory?customerId=${inputValue}`);
    
    let orderResponse = await orderData.json();
    let data = [...orderResponse];
    let originalData = structuredClone(data);
    addOrderBtn.style.display = "block";
    loader.style.display = "none";
    let orderlist = orderResponse;
    let itemsOdrArr = [];
    orderlist.forEach((order) => {
      let itemsofOrder = order.items;
      itemsOdrArr.push(itemsofOrder);
    });

    let combinedOrderArr = [];
    originalData.forEach((order) => {
      // console.log(order)
      let existingCust = combinedOrderArr.find(
        (obj) => obj.customerId === order.customerId,
      );

      let orderDAta = { ...order };
      delete orderDAta.customerId;
      delete orderDAta.customername;
  

      if (existingCust) {
        existingCust.items.push(order.items);
        existingCust.orders.push(orderDAta);
      } else {
        combinedOrderArr.push({
          customerId: order.customerId,
          customername: order.customername,
          discount: order.discount,
          items: [order.items],
          orders: [orderDAta],
        });
      }
    });
    let OrginalOrderHistory = combinedOrderArr;
    //  console.log(OrginalOrderHistory)

    //TotalItemsInOrder :......>
    let TotalItemsInOrder = [];
    for (let product of OrginalOrderHistory) {
      let allItems = product.items;
      let sum = 0;
      for (let order of allItems) {
        let orderLength = order.length;
        sum += orderLength;
      }
      // console.log(sum)
      TotalItemsInOrder.push(sum);
    }
    OrginalOrderHistory.forEach((item, index) => {
      item.TotalItemsInList = TotalItemsInOrder[index];
    });

    // Average Of ItemPer Order:
    let arrOfPrice = [];
    let totalitemsOutput = [];
    for (let productInorder of OrginalOrderHistory) {
      let totalitems = 0;
      let orderItems = productInorder.orders;
      let sumOfPrice = 0;
      orderItems.forEach((item) => {
        let productItem = item.items;
        // console.log(productItem)
        let totalOfPricelength = productItem.length;
        totalitems += totalOfPricelength;

        for (let price of productItem) {
          // console.log(price)
          if(price===undefined || price===null){
            let priceSum = 0 
          }else{
            let priceSum = price.price;
            sumOfPrice += priceSum;
          }
        }
      });

      let totalSumOfPrice = sumOfPrice.toFixed(2);
      arrOfPrice.push(totalSumOfPrice);
      // console.log(totalSumOfPrice)
      totalitemsOutput.push(totalitems);
    }
    let finalAvgOfItems = arrOfPrice.map((price, index) => {
      return parseInt(price / totalitemsOutput[index]).toFixed(2);
    });

    OrginalOrderHistory.forEach((item, index) => {
      item.TotalItemAvgPrice = finalAvgOfItems[index];
    });
    //  console.log(OrginalOrderHistory)
    // totalAmount ...>
    OrginalOrderHistory.forEach((item, index) => {
      item.TotalAmount = arrOfPrice[index];
    });
    // console.log(arrOfPrice)

    //totalOrders :......>
    let arrOfTotalOrders = [];
    for (let order of OrginalOrderHistory) {
      // console.log(order)
      let orderOfCustomer = order.orders;
      // console.log(orderOfCustomer)
      let totalOrdersOfClient = orderOfCustomer.length;
      arrOfTotalOrders.push(totalOrdersOfClient);
    }
    // console.log(arrOfToalOrders);//total odrers
    OrginalOrderHistory.forEach((item, index) => {
      item.TotalOrders = arrOfTotalOrders[index];
    });
    //  console.log(OrginalOrderHistory)

    //Average Item Per Order :......>
    let orderArr = [];
    let itemsArr = [];
    for (let itemsInOrder of OrginalOrderHistory) {
      let totalItemsInOrder = itemsInOrder.TotalItemsInList;
      itemsArr.push(totalItemsInOrder);
      let totalOrdersInOrder = itemsInOrder.TotalOrders;
      orderArr.push(totalOrdersInOrder);
      // console.log(totalOrdersInOrder)
      //  console.log(totalOrdersInOrder)
    }
    let averageofOrderItem = itemsArr.map((item, index) => {
      return item / orderArr[index];
    });
    //  console.log(averageofOrderItem)
    OrginalOrderHistory.forEach((item, index) => {
      item.AverageOfItemPerOrder = averageofOrderItem[index];
    });
    //  console.log(OrginalOrderHistory);

    //discount per Item:
    let totalDisPerItem = [];
    for (let customer of OrginalOrderHistory) {
      for (let order of customer.orders) {
        let totalDiscount = 0;

        for (let dis of order.discount) {
          totalDiscount += dis.amount;
        }

        let discountPerItem = totalDiscount / order.items.length;
        totalDisPerItem.push(discountPerItem);
        // console.log(discountPerItem);
      }
    }
    OrginalOrderHistory.forEach((item, index) => {
      item.DiscountPerItem = totalDisPerItem[index];
    });
    // console.log(totalDisPerItem)

    //total discount
    OrginalOrderHistory.forEach((customer) => {
      let totalDiscount = 0;

      customer.orders.forEach((order) => {
        order.discount.forEach((dis) => {
          totalDiscount += dis.amount;
        });
      });

      customer.TotalDiscount = Math.floor(totalDiscount);
    });

    //net total amount :
    let newNetAMountArr = [];
    OrginalOrderHistory.forEach((customer) => {
      let NettotalAmount = (
        customer.TotalAmount - customer.TotalDiscount
      ).toFixed(2);
      newNetAMountArr.push(NettotalAmount);
    });
    // console.log(newNetAMountArr);
    OrginalOrderHistory.forEach((item, index) => {
      item.NetTotalAmount = newNetAMountArr[index];
    });

    //Average Discount Per Order
    let avgDisPerOrderArr = [];
    OrginalOrderHistory.forEach((client) => {
      let avgDisPerOrder = parseInt(
        client.TotalDiscount / client.TotalOrders,
      ).toFixed(2);
      avgDisPerOrderArr.push(avgDisPerOrder);
    });
    OrginalOrderHistory.forEach((item, index) => {
      item.AvgDiscountPerOrder = avgDisPerOrderArr[index];
    });
    // console.log(avgDisPerOrderArr)

    // average Order Amount
    OrginalOrderHistory.forEach((customer) => {
      customer.AverageOrderAmount = parseInt(
        customer.TotalAmount / customer.TotalOrders,
      ).toFixed(2);
    });

    // console.log(OrginalOrderHistory);

    //Average Item Price:
    let averageItemPriceArr = [];
    OrginalOrderHistory.forEach((customer) => {
      let TotalItemsInList = (
        customer.TotalAmount / customer.TotalItemsInList
      ).toFixed(2);
      averageItemPriceArr.push(TotalItemsInList);
    });
    OrginalOrderHistory.forEach((item, index) => {
      item.AverageItemPrice = averageItemPriceArr[index];
    });
    // console.log(averageItemPriceArr)

    let anotherItemsArr = [];
    OrginalOrderHistory.forEach((client) => {
      let arrOfNames = [];
      let clientsOrder = client.orders;
      // console.log(clientsOrder)
      for (let itemsInOrder of clientsOrder) {
        // console.log(itemsInOrder)
        let itemsInOrderList = itemsInOrder.items;
        for (let productsInOrder of itemsInOrderList) {
          // console.log(productsInOrder)
          arrOfNames.push(productsInOrder.name);
          // console.log(arrOfNames)
        }
      }
      anotherItemsArr.push(arrOfNames);
    });
    OrginalOrderHistory.forEach((item, index) => {
      item.ItemsInOrder = anotherItemsArr[index];
    });

    //orderPrices :....<

    let finalPriceOfOrder = [];
    OrginalOrderHistory.forEach((customer) => {
      let arrayOfPrice = [];
      let clientorders = customer.orders;
      for (let orderPrice of clientorders) {
        let orderarray = orderPrice.items;
        for (let priceOfOrders of orderarray) {
          let finalPrice = priceOfOrders.price;
          arrayOfPrice.push(finalPrice);
        }
      }
      let totalSum = arrayOfPrice.reduce((acc, curr) => {
        return acc + curr;
      }, 0);
      let sumOfTotal = Math.floor(totalSum);
      finalPriceOfOrder.push(sumOfTotal);
    });

    OrginalOrderHistory.forEach((item, index) => {
      item.TotalPriceOfEachItem = finalPriceOfOrder[index];
    });

    console.log(OrginalOrderHistory);

    // //table :
    let table = document.createElement("table");
    let thead = document.createElement("thead");
    let headerRow = document.createElement("tr");
    let headings = [
      "CustomerName",
      "CustomerId",
      "TotalOrder",
      "Items",
      "price",
      "AvgItemPerOrder",
      "TotalItem",
      "AvgItemPrice",
      "AverageOrderAmount",
      "TotalAmount",
      "TotalDiscount",
      "AverageDiscountPerOrder",
      "NetTotalAmount",
    ];
    headings.forEach((heading) => {
      let th = document.createElement("th");
      th.innerText = heading;
      th.style.backgroundColor = "lightblue";
      th.style.color = "black";
      th.style.padding = "10px";
      th.style.margin = "20%";
      th.style.width = "20px";
      th.style.border = "1px solid black";
      headerRow.appendChild(th);
      // console.log(heading)
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);
    let tbody = document.createElement("tbody");

    OrginalOrderHistory.forEach((guest) => {
      let row = document.createElement("tr");

      let customerTd = document.createElement("td");
      customerTd.innerText = guest.customername;

      let customerIdTd = document.createElement("td");
      customerIdTd.innerText = guest.customerId;

      let TotalOrdersTd = document.createElement("td");
      TotalOrdersTd.innerText = guest.TotalOrders;

      let ItemsTd = document.createElement("td");
      ItemsTd.innerText = guest.ItemsInOrder;

      let priceTd = document.createElement("td");
      priceTd.innerText = guest.TotalPriceOfEachItem;

      let AvgItemCostTd = document.createElement("td");
      AvgItemCostTd.innerText = guest.AverageOfItemPerOrder;

      let TotalitemsTd = document.createElement("td");
      TotalitemsTd.innerText = guest.TotalItemsInList;

      let AvgItemPriceTd = document.createElement("td");
      AvgItemPriceTd.innerText = guest.AverageItemPrice;

      let AvgOrderAmountTd = document.createElement("td");
      AvgOrderAmountTd.innerText = guest.AverageOrderAmount;

      let totalAmountTd = document.createElement("td");
      totalAmountTd.innerText = guest.TotalAmount;

      let totalDiscountTd = document.createElement("td");
      totalDiscountTd.innerText = guest.TotalDiscount;

      let AvgDisPerOrderTd = document.createElement("td");
      AvgDisPerOrderTd.innerText = guest.AvgDiscountPerOrder;

      let netAmountTd = document.createElement("td");
      netAmountTd.innerText = guest.NetTotalAmount;

      row.appendChild(customerTd);
      row.appendChild(customerIdTd);
      row.appendChild(TotalOrdersTd);
      row.appendChild(ItemsTd);
      row.appendChild(priceTd);
      row.appendChild(AvgItemCostTd);
      row.appendChild(TotalitemsTd);
      row.appendChild(AvgItemPriceTd);
      row.appendChild(AvgOrderAmountTd);
      row.appendChild(totalAmountTd);
      row.appendChild(totalDiscountTd);
      row.appendChild(AvgDisPerOrderTd);
      row.appendChild(netAmountTd);

      tbody.appendChild(row);
      table.appendChild(tbody);
    });

    OrderContainer.appendChild(table);
    document.body.append(addOrderBtn);
    let allTdTag = document.querySelectorAll("td");
    allTdTag.forEach((tag) => {
      tag.style.textAlign = "center";
      tag.style.border = "2px solid black";
      tag.style.padding = "6px";
    });
    // button.disabled="false";
  } catch (error) {
    console.error(error);
  }
};
// button.classList.toggle("active");
button2.innerText = "Order-History";
button2.style.width = "120px";
button2.style.cursor = "pointer";
button2.style.height = "26px"; 
button2.className = "active-tab orderData";
button2.style.color = "black";
button2.style.backgroundColor = " lightgrey";

tabNavigation.appendChild(button);
tabNavigation.appendChild(button2);
mainBody.appendChild(loader);




let addOrderBtn = document.createElement("button");
addOrderBtn.innerText = "Add-Order";
addOrderBtn.style.cssText =
  " width: 119px ;height: 32px; border: 2px; border-radius: 10px; ; background-color:lightblue ; display:flex ; flex-direction:center";

let inputItem;
let inputPrice;
let inputItemId;
let inputdiv;
// let disDiv  ;
let DiscountForm;


let itemContainer;
function AddMoreItems() {

  itemContainer = document.createElement("div");

  inputdiv = document.createElement("div");
  let inputItemDiv = document.createElement("div");
  let itemLabel = document.createElement("label");
  itemLabel.textContent = "Item :";
  // itemLabel.htmlFor="item";

  inputItem = document.createElement("input");
  inputItem.placeholder = "Item";
  inputItem.className = "userItem";
  inputItem.type = "text";
  inputItemDiv.append(itemLabel, inputItem);

  let priceInputdiv = document.createElement("div");
  let pricelabel = document.createElement("label");
  pricelabel.textContent = "price :";

  inputPrice = document.createElement("input");
  inputPrice.placeholder = "Price";
  inputPrice.className = "userItemPrice";
  inputPrice.type = "number";
  priceInputdiv.append(pricelabel, inputPrice);

  let idInputDiv = document.createElement("div");
  let Idlabel = document.createElement("label");
  Idlabel.textContent = "id :";

  inputItemId = document.createElement("input");
  inputItemId.placeholder = "id";
  inputItemId.className = "userItemId";
  inputItemId.type = "text";
  idInputDiv.append(Idlabel, inputItemId);



  let removediv = document.createElement("div");
  let removeItemBtn = document.createElement("button");
  removeItemBtn.type = "button";
  removeItemBtn.innerText = "Remove Item";

  removeItemBtn.addEventListener("click", () => {
    itemContainer.remove();
  });
  removediv.append(removeItemBtn);

  
  inputdiv.append(inputItemDiv, priceInputdiv, idInputDiv, removediv);
  inputdiv.style.cssText =
    "background-color: pink;width: fit-content; padding: 12px; height:fit-content";

  itemContainer.append(inputdiv);
  mainBody.appendChild(itemContainer);
}


let addItem;
let addDiscountBtn;
let cancelOrder;
let containerDiv;
let submitFormBtn;
let couponForm;
let customerDiv;
function createCustomerOrder() {
  addOrderBtn.addEventListener("click", () => {
    addOrderBtn.style.display = "none";
    containerDiv = document.createElement("div");
    containerDiv.id = "mainDiv";

    customerDiv = document.createElement("div");
    customerDiv.id = "clientDiv";
    let customerForm = document.createElement("form");
    customerForm.innerHTML = `
  <label>CustomerName: </label>
  <input type="text" id="clientName" placeholder="Enter Customer Name"><br>
  <label>CustomerId: </label>
  <input text="type" id="clientId" placeholder="Enter customer Id"><br>
  <label>Item:</label>
  <input type="text" class="item" placeholder="Enter Item"><br>
  <label>ItemPrice:</label>
  <input type="number" class="itemPrice" placeholder="Enter Price"><br>
  <label>ItemId</label>
  <input type="text" class="itemId" placeholder="Enter OrderID"><br>
  `;

    couponForm = document.createElement("form");
    couponForm.innerHTML = `
  <form id="discountForm">
  <label>CouponId:</label>
  <input type="text" id="couponId" placeholder="couponId">
  <label>Amount:</label>
  <input type="number" id="disAmount" placeholder="Amount">
  <br>
  `;

    let removeDisBtn = document.createElement("button");
    removeDisBtn.type = "button";
    removeDisBtn.innerText = "Remove";
    removeDisBtn.addEventListener("click", removeDiscount);
    couponForm.append(removeDisBtn);

    addItem = document.createElement("button");
    addItem.innerText = "Add Item";
    addItem.type = "button";
    addItem.addEventListener("click", AddMoreItems);

    customerDiv.append(customerForm);
    customerDiv.append(couponForm, addItem);

    let cancelDiv = document.createElement("div");
    cancelOrder = document.createElement("button");
    cancelOrder.type = "button";
    cancelOrder.innerText = "Cancel Order";
    cancelOrder.addEventListener("click", cancelCustomerOrder);
    cancelDiv.append(cancelOrder);

    let submitDiv = document.createElement("div");
    submitFormBtn = document.createElement("button");
    submitFormBtn.type = "button";
    submitFormBtn.innerText = "Submit Order";
    submitFormBtn.addEventListener("click", async(e) => {
      e.preventDefault();

      let item = document.querySelector(".item").value;
      let price =parseInt( document.querySelector(".itemPrice").value);
      let id = document.querySelector(".itemId").value;
      let coupon = document.getElementById("couponId").value;
      let Amount = parseInt(document.getElementById("disAmount").value);
      let items = document.querySelector(".userItem").value;
      let ids = document.querySelector(".userItemId").value;
      let prices = parseInt(document.querySelector(".userItemPrice").value);

      
      let customer ={
       customername :document.getElementById("clientName").value,
       customerId :document.getElementById("clientId").value,
       items :[
        {name :item , id  , price},
        {name:items , id:ids , price:prices}
      ] ,
      discount :[{couponId :coupon , amount:Amount}]
      }
      console.log(customer);
      await fetch("http://localhost:3000/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(customer),
    });
  });
  submitDiv.append(submitFormBtn);

    containerDiv.append(customerDiv)
    containerDiv.append(cancelDiv, submitDiv);
    mainBody.appendChild(containerDiv);
    document.getElementById("mainDiv").style.cssText =
    "background-color : gainsboro ; width:fit-content ; height:fit-content ; border:5px  ; padding:30px";
  });
}
mainBody.style.cssText = "display: flex; flex-direction: column; gap: 17px;";
createCustomerOrder();

function deleteDiscount() {
  DiscountForm.remove();
}

function removeDiscount() {
  couponForm.remove();
}

function cancelCustomerOrder() {
  customerDiv.remove();
  containerDiv.remove();
  inputdiv.remove();
  addOrderBtn.style.display = "block";
}
