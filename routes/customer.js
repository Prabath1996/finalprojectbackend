const express = require("express");
const Customer = require("../models/Customer")
const router = express.Router();
const {
  getAllCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer
} = require("../models/customerController");

// Get all customers
router.get("/", async (req, res) => {
  try {
    const customers = await getAllCustomers();
    res.json(customers);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch customers" });
  }
});

// Get customer by ID
router.get("/:id", async (req, res) => {
  try {
    const customer = await getCustomerById(req.params.id);
    if (customer) {
      res.json(customer);
    } else {
      res.status(404).json({ error: "Customer not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch customer" });
  }
});

// Create a new customer
router.post("/", async (req, res) => {
  try {
    const customerId = await createCustomer(req.body);
    res.status(201).json({ id: customerId });
  } catch (error) {
    res.status(500).json({ error: "Failed to create customer" });
  }
});

// Update a customer
router.put("/:id", async (req, res) => {
  try {
    await updateCustomer(req.params.id, req.body);
    res.json({ message: "Customer updated successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to update customer" });
  }
});

// Delete a customer
router.delete("/:id", async (req, res) => {
  try {
    await deleteCustomer(req.params.id);
    res.json({ message: "Customer deleted successfully" });
  }
  catch (error) {
    res.status(500).json({ error: "Failed to delete customer" });
  }
}); 
module.exports = router;