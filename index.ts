// ==========================================
// TASK 1: Function with Multiple Parameters
// ==========================================
function calculateTotal(
  price: number,
  quantity: number,
  discount: number = 0,
): number {
  const totalBeforeDiscount = price * quantity;
  return totalBeforeDiscount - discount;
}

// ==========================================
// TASK 2: Using Union Types
// ==========================================
let id: string | number;

function displayId(incomingId: string | number): void {
  if (typeof incomingId === "string") {
    console.log(`ID (String): ${incomingId.toUpperCase()}`);
  } else if (typeof incomingId === "number") {
    console.log(`ID (Number): ${incomingId * 10}`);
  }
}

// ==========================================
// TASK 3: Typing an Array of Objects
// ==========================================
// Using a specific union literal type for safety
type OrderStatus = "pending" | "shipped" | "delivered";

interface Order {
  orderId: string;
  amount: number;
  status: OrderStatus;
}

function filterOrdersByStatus(
  ordersList: Order[],
  targetStatus: OrderStatus,
): Order[] {
  return ordersList.filter((order) => order.status === targetStatus);
}

// ==========================================
// TASK 4: Tuples and Record Objects
// ==========================================
type ProductTuple = [string, number, number]; // [name, price, stockChange]
interface Inventory {
  [key: string]: number;
}

function updateStock(
  inventory: Inventory,
  productInfo: ProductTuple,
): Inventory {
  const [productName, , stockChange] = productInfo; // Destructuring the tuple

  // Create a new shallow copy of inventory to follow immutable practices
  const updatedInventory = { ...inventory };

  if (updatedInventory[productName] !== undefined) {
    updatedInventory[productName] += stockChange;
  } else {
    updatedInventory[productName] = stockChange;
  }

  return updatedInventory;
}

// ==========================================
// TESTS (Executing and checking results)
// ==========================================
console.log("--- Testing Task 1 ---");
console.log(`Total (with discount): ${calculateTotal(100, 3, 50)}`); // 100 * 3 - 50 = 250
console.log(`Total (default discount): ${calculateTotal(50, 2)}`); // 50 * 2 - 0 = 100

console.log("\n--- Testing Task 2 ---");
id = "text-id-twelve";
displayId(id); // Expected: TEXT-ID-TWELVE
id = 45;
displayId(id); // Expected: 450

console.log("\n--- Testing Task 3 ---");
const sampleOrders: Order[] = [
  { orderId: "ORD001", amount: 250, status: "pending" },
  { orderId: "ORD002", amount: 450, status: "shipped" },
  { orderId: "ORD003", amount: 120, status: "pending" },
  { orderId: "ORD004", amount: 890, status: "delivered" },
];
const pendingOrders = filterOrdersByStatus(sampleOrders, "pending");
console.log("Pending Orders:", pendingOrders);

console.log("\n--- Testing Task 4 ---");
const currentInventory: Inventory = { Laptop: 5, Mouse: 12 };
const newProduct: ProductTuple = ["Keyboard", 45, 8];
const updatedProduct: ProductTuple = ["Laptop", 1200, 3];

let myStock = updateStock(currentInventory, newProduct);
myStock = updateStock(myStock, updatedProduct);
console.log("Updated Inventory:", myStock);
