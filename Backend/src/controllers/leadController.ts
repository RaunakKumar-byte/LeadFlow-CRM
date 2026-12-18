
import type { Request, Response } from "express";
import prisma from "../config/db.js";

const allowedStatuses = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "CONVERTED",
  "LOST"
];

// CREATE LEAD
export const createLead = async (req: Request, res: Response) => {
  try {
    const { title, description, status, source, customerId } = req.body;

    if (!title || !customerId) {
      return res.status(400).json({
        success: false,
        message: "Title and customerId are required"
      });
    }

    if (
      status !== undefined &&
      (typeof status !== "string" || !allowedStatuses.includes(status))
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid lead status",
        allowedStatuses
      });
    }

    const lead = await prisma.lead.create({
      data: {
        title,
        description,
        status: status || "NEW",
        source,
        customerId
      },
      include: { customer: true }
    });

    return res.status(201).json({
      success: true,
      data: lead
    });

  } catch (error) {
    console.error("Create lead error:", error);

    return res.status(400).json({
      success: false,
      message: "Failed to create lead. Check customerId."
    });
  }
};



export const getLeads = async (req: Request, res: Response) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));
    const skip = (page - 1) * limit;

    const { status, search } = req.query;

     if (
      status !== undefined &&
      (typeof status !== "string" || !allowedStatuses.includes(status))
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid lead status",
        allowedStatuses
      });
    }

    const where: any = {};

    if (status) {
      where.status = String(status);
    }

    if (search) {
      where.OR = [
        {
          title: {
            contains: String(search),
            mode: "insensitive"
          }
        },
        {
          description: {
            contains: String(search),
            mode: "insensitive"
          }
        }
      ];
    }

      

    const [leads, total] = await Promise.all([
      prisma.lead.findMany({
        where,
        include: { customer: true },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit
      }),
      prisma.lead.count({ where })
    ]);

    return res.json({
      success: true,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      },
      data: leads
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch leads"
    });
  }
};


// GET LEAD BY ID
export const getLeadById = async (req: Request, res: Response) => {
  try {
    const lead = await prisma.lead.findUnique({
      where: { id: req.params.id as string },
      include: { customer: true }
    });

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found"
      });
    }

    return res.json({ success: true, data: lead });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch lead"
    });
  }
};


export const updateLead = async (req: Request, res: Response) => {
  try {
    const { title, description, status, source, customerId } = req.body;

    // Validate status
    if (
      status !== undefined &&
      (typeof status !== "string" || !allowedStatuses.includes(status))
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid lead status",
        allowedStatuses
      });
    }

    const lead = await prisma.lead.update({
      where: { id: req.params.id as string },
      data: {
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(status !== undefined && { status }),
        ...(source !== undefined && { source }),
        ...(customerId !== undefined && { customerId })
      },
      include: { customer: true }
    });

    return res.json({
      success: true,
      data: lead
    });

  } catch (error) {
    console.error("Update lead error:", error);

    return res.status(400).json({
      success: false,
      message: "Lead not found or invalid customerId"
    });
  }
};


// DELETE LEAD
export const deleteLead = async (req: Request, res: Response) => {
  try {
    await prisma.lead.delete({
      where: { id: req.params.id as string }
    });

    return res.json({
      success: true,
      message: "Lead deleted successfully"
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: "Lead not found"
    });
  }
};
