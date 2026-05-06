export const products = [
  { id: 1, name: "Fresh Spinach", price: 25, unit: "kg", img: "🥬", tag: "Leafy", farmer: "Rajan's Farm", rating: 4.8, stock: "high" },
  { id: 2, name: "Carrots", price: 40, unit: "kg", img: "🥕", tag: "Root", farmer: "Deepa's Veg", rating: 4.5, stock: "high" },
  { id: 3, name: "Tomato", price: 30, unit: "kg", img: "🍅", tag: "Fruit Veg", farmer: "Ernakulam Agri", rating: 4.9, stock: "low" },
  { id: 4, name: "Capsicum", price: 60, unit: "kg", img: "🫑", tag: "Fruit Veg", farmer: "Hilltop Produce", rating: 4.7, stock: "high" },
  { id: 5, name: "Ginger", price: 120, unit: "kg", img: "🫚", tag: "Root", farmer: "Wayanad Farms", rating: 4.9, stock: "high" },
  { id: 6, name: "Bitter Gourd", price: 45, unit: "kg", img: "🥒", tag: "Fruit Veg", farmer: "Rajan's Farm", rating: 4.4, stock: "high" },
];

export const recentOrders = [
  { id: "VG-2847", items: "Spinach, Tomatoes", amount: 285, status: "transit", client: "Fresh Mart", time: "2h ago" },
  { id: "VG-2801", items: "Carrots, Capsicum", amount: 420, status: "delivered", client: "Daily Greens", time: "5h ago" },
  { id: "VG-2756", items: "Onions, Bitter Gourd", amount: 190, status: "delivered", client: "Veg Corner", time: "1d ago" },
];

export const farmerRows = [
  { name: "Rajan Pillai", location: "Aluva, KL", crops: "Spinach, Gourd", volume: "450kg/wk", rating: "4.8", status: "Active" },
  { name: "Deepa Nair", location: "Kochi, KL", crops: "Carrots, Beans", volume: "320kg/wk", rating: "4.5", status: "Active" },
  { name: "Thomas Kutty", location: "Muvattupuzha", crops: "Tubers, Ginger", volume: "800kg/wk", rating: "4.9", status: "Active" },
  { name: "Suresh Babu", location: "Perumbavoor", crops: "Mixed Veg", volume: "120kg/wk", rating: "3.2", status: "Pending" },
];

export const adminStats = [
  { label: "Total Revenue", value: "₹4.2L", change: "+12.5%", up: true, icon: "finance" },
  { label: "Active Orders", value: "84", change: "+5.2%", up: true, icon: "cart" },
  { label: "Total Farmers", value: "156", change: "+8", up: true, icon: "farmers" },
  { label: "Pending Deliveries", value: "12", change: "-2", up: false, icon: "tracking" },
];
