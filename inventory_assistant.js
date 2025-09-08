let itemName = "Wine bottle";
let unitCost = 10.25;
let currentStock = 100;
let reorderLevel = 25;
let targetStock = 100;
let weeklyDemand = 10;
let supplierLeadTimeWeeks = 1;

let weeksOfCover = weeklyDemand > 0 ? currentStock / weeklyDemand : Infinity;
let stockDeficit = Math.max(0, targetStock - currentStock);
let reorderQuantity = (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks) ? Math.ceil(stockDeficit) : 0;
let estimatedReorderCost = reorderQuantity * unitCost;
let reorderNow = (boolean) = currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks;

console.log("The item name is: " + itemName + ".");
console.log("The number of weeks (rounded to 2 decimals) required for cover is: " + weeksOfCover.toFixed(2) +".");
console.log("The status of needing to reorder is: " + reorderNow + ".");
console.log("The recommended reorder quantity is: " + reorderLevel + ".");
console.log("The estimated reorder cost is: " + estimatedReorderCost.toFixed(2) + ".");