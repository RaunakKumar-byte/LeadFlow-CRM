
import type { Request, Response } from "express";
import prisma from "../config/db.js";

// CREATE CUSTOMER
export const createCustomer = async (req: Request, res: Response) => {
  try {
    const { name, email, phone, company } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Name and email are required"
      });
    }

    const customer = await prisma.customer.create({
      data: { name, email, phone, company }
    });

    return res.status(201).json({
      success: true,
      data: customer
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Failed to create customer"
    });
  }
};

// GET ALL CUSTOMERS
export const getCustomers = async (req: Request, res: Response) => {
  try {
    const customers = await prisma.customer.findMany({
      orderBy: { createdAt: "desc" }
    });

    return res.status(200).json({
      success: true,
      count: customers.length,
      data: customers
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch customers"
    });
  }
};



// GET CUSTOMER BY ID
export const getCustomerById = async (req: Request, res: Response) => {
  try {
    const customer = await prisma.customer.findUnique({
      where: { id: req.params.id as string }
    });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found"
      });
    }

    return res.json({ success: true, data: customer });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch customer"
    });
  }
};

// UPDATE CUSTOMER
export const updateCustomer = async (req: Request, res: Response) => {
  try {
    const { name, email, phone, company } = req.body;

    const customer = await prisma.customer.update({
      where: { id: req.params.id as string },
      data: { name, email, phone, company }
    });

    return res.json({ success: true, data: customer });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: "Customer not found or update failed"
    });
  }
};

// DELETE CUSTOMER
export const deleteCustomer = async (req: Request, res: Response) => {
  try {
    await prisma.customer.delete({
      where: { id: req.params.id as string }
    });

    return res.json({
      success: true,
      message: "Customer deleted successfully"
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: "Customer not found"
    });
  }
};