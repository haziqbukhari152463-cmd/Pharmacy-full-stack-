const db = require('./connection');
const express = require('express');
const bodyparser = require('body-parser');
const UserModel = require('./Models/UsersModel');
const MedicineModel = require('./Models/MedicineModel');
const OrderModel = require('./Models/OrderModel');
const ComplaintModel = require('./Models/ComplaintModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
app.use(bodyparser.json());
app.use(cors());

app.get("/", (req, res) => {
    res.send("Haziq's Pharmacy API is running...");
});

// --- AUTHENTICATION ENDPOINTS ---
app.post("/register", async (req, res) => {
    try {
        const password = req.body.password;
        const saltrounds = 10;
        const newpassword = await bcrypt.hash(password, saltrounds);
        const data = new UserModel({
            name: req.body.name,
            email: req.body.email,
            contact: req.body.contact,
            password: newpassword,
            role: req.body.role
        });
        await data.save();
        res.send("User registered successfully");
    } catch (err) {
        console.error("Register Error:", err);
        res.status(500).send("Error while registering user");
    }
});

app.post("/login", async (req, res) => {
    try {
        const e = req.body.email;
        const p = req.body.password;
        const finduser = await UserModel.findOne({ email: e });
        if (finduser) {
            const pm = await bcrypt.compare(p, finduser.password);
            if (pm) {
                const token = jwt.sign({ id: finduser._id, role: finduser.role }, "hazigs_secret_key", { expiresIn: '1d' });
                res.send({
                    "message": "User Login",
                    "token": token,
                    "role": finduser.role,
                    "user_id": finduser._id,
                    "name": finduser.name
                });
            } else {
                res.status(400).send("Invalid password");
            }
        } else {
            res.status(404).send("User not found");
        }
    } catch (err) {
        console.error("Login Error:", err);
        res.status(500).send("Error during login");
    }
});

// --- MEDICINE ENDPOINTS (Retailer: Medicine Add / Search Medicine) ---
app.post("/add-medicine", async (req, res) => {
    try {
        const medicine = new MedicineModel({
            name: req.body.name,
            price: req.body.price,
            quantity: req.body.quantity,
            expiryDate: req.body.expiryDate,
            image: req.body.image
        });
        await medicine.save();
        res.send("Medicine added successfully");
    } catch (err) {
        console.error("Add Medicine Error:", err);
        res.status(500).send("Error adding medicine");
    }
});

app.get("/medicines", async (req, res) => {
    try {
        const medicines = await MedicineModel.find();
        res.json(medicines);
    } catch (err) {
        res.status(500).send("Error fetching medicines");
    }
});

// --- EXPIRY HANDLE ENDPOINT (Retailer) ---
app.get("/expiry-medicines", async (req, res) => {
    try {
        const today = new Date();
        const thirtyDaysFromNow = new Date();
        thirtyDaysFromNow.setDate(today.getDate() + 30);

        const expiring = await MedicineModel.find({ expiryDate: { $lte: thirtyDaysFromNow } });
        res.json(expiring);
    } catch (err) {
        res.status(500).send("Error checking expiry medicines");
    }
});

// --- ORDER ENDPOINTS (Customer: Order Medicine / Retailer: Order See) ---
app.post("/place-order", async (req, res) => {
    try {
        const { customer_id, items, totalAmount, shippingAddress, contactNumber } = req.body;

        if (!customer_id || !items || items.length === 0 || !shippingAddress || !contactNumber) {
            return res.status(400).send("All order fields are required");
        }

        const order = new OrderModel({
            customer: customer_id,
            items: items,
            totalAmount: totalAmount,
            shippingAddress: shippingAddress,
            contactNumber: contactNumber,
            status: "Pending"
        });

        await order.save();
        res.send("Order placed successfully");
    } catch (err) {
        console.error("Order Error Details:", err);
        res.status(500).send("Error placing order: " + err.message);
    }
});

app.get("/orders", async (req, res) => {
    try {
        const orders = await OrderModel.find().populate('customer', 'name email');
        res.json(orders);
    } catch (err) {
        res.status(500).send("Error fetching orders");
    }
});

app.put("/update-order-status/:id", async (req, res) => {
    try {
        const updatedOrder = await OrderModel.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        );
        res.send("Order status updated successfully");
    } catch (err) {
        res.status(500).send("Error updating order status");
    }
});

// --- COMPLAINT ENDPOINTS (Customer Complain / Retailer Complain Answer) ---
app.post("/submit-complaint", async (req, res) => {
    try {
        const complaint = new ComplaintModel({
            customer: req.body.customer_id,
            subject: req.body.subject,
            description: req.body.description,
            reply: "",
            status: "Open"
        });
        await complaint.save();
        res.send("Complaint submitted successfully");
    } catch (err) {
        res.status(500).send("Error submitting complaint");
    }
});

app.get("/complaints", async (req, res) => {
    try {
        const complaints = await ComplaintModel.find().populate('customer', 'name email');
        res.json(complaints);
    } catch (err) {
        res.status(500).send("Error fetching complaints");
    }
});

app.put("/answer-complaint/:id", async (req, res) => {
    try {
        await ComplaintModel.findByIdAndUpdate(
            req.params.id,
            { reply: req.body.reply, status: "Resolved" },
            { new: true }
        );
        res.send("Complaint answered successfully");
    } catch (err) {
        res.status(500).send("Error answering complaint");
    }
});

app.listen(6002, () => {
    console.log("Haziq's Pharmacy Server running on port 6002");
});