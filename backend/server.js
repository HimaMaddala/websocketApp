import express from "express";
import { WebSocketServer } from "ws";
import { createClient } from "@supabase/supabase-js";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

// Supabase
const supabase = createClient("https://vgbojiibykdzxewtvdbe.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZnYm9qaWlieWtkenhld3R2ZGJlIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NDE3NTQ5NiwiZXhwIjoyMDg5NzUxNDk2fQ.FrVqK4mG7G4k4W6fZbs_GMIIozqlKhb5gIBN2Nj4Cig");

// HTTP server
const server = app.listen(3000, () => {
  console.log("Server running on port 3000");
});

// WebSocket server
const wss = new WebSocketServer({ server });

// store clients
let clients = [];

// WebSocket connection
wss.on("connection", async (ws) => {
  clients.push(ws);

  //sends data to client on connection - pushes data immediately
  const { data } = await supabase.from("orders").select("*");

  ws.send(JSON.stringify({
    type: "INIT",
    orders: data
  }));

  ws.on("close", () => {
    clients = clients.filter(c => c !== ws);
  });
});

// 🔁 Broadcast function
async function broadcastOrders() {
  const { data } = await supabase.from("orders").select("*");

  clients.forEach(client => {
    client.send(JSON.stringify({
      type: "ORDERS_UPDATED",
      orders: data
    }));
  });
}

function broadcast(data) {
  clients.forEach(client => {
    client.send(JSON.stringify(data));
  });
}

// 🧾 API: Create Order (Customer)
app.post("/order", async (req, res) => {
  const { item } = req.body;

  const { data } = await supabase
    .from("orders")
    .insert([{ item, status: "CREATED" }])
    .select();

  const newOrder = data[0];

  // 🔥 send only new order
  broadcast({
    type: "ORDER_CREATED",
    order: newOrder
  });

  res.json(newOrder);
});

// 🍳 API: Update Status (Restaurant)
app.put("/order/:id", async (req, res) => {
  const { status } = req.body;
  const { id } = req.params;

  const { data } = await supabase
    .from("orders")
    .update({ status })
    .eq("id", id)
    .select();

  const updatedOrder = data[0];

  // 🔥 send only updated order
  broadcast({
    type: "ORDER_UPDATED",
    order: updatedOrder
  });

  res.json(updatedOrder);
});