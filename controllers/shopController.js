import { PrismaClient } from "../prisma/generated/index.js";
const prisma = new PrismaClient();

// CREATE SHOP (POST)
export const createShop = async (req, res) => {
  try {
    const {
      name,
      ownerName,
      phone,
      email,
      address,
      city,
      state,
      pincode,
      gstNumber,
      category,
    } = req.body;

    // Required fields validation
    if (!name || !phone || !email || !address || !city || !state || !pincode) {
      return res.status(400).json({
        error: "name, phone, email, address, city, state, pincode are required",
      });
    }

    // Save Shop in DB
    const newShop = await prisma.shop.create({
      data: {
        name,
        ownerName,
        phone,
        email,
        address,
        city,
        state,
        pincode,
        gstNumber,
        category,
      },
    });

    // Send response
    res.status(201).json({
      message: "Shop created successfully",
      shop: newShop,
    });
  } catch (error) {
    console.error("Error creating shop:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
