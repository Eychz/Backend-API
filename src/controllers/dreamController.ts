import { Request, Response } from "express";
import {
  CreateDreamService,
  GetDreamsService,
  GetDreamByIdService,
  UpdateDreamService,
  DeleteDreamService,
} from "@/services/dream/index.js";

export const createDream = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.sub;
    const dream = await CreateDreamService(userId, req.body);
    res.status(201).json({ status: "success", data: dream });
  } catch (error: any) {
    res.status(500).json({ status: "error", error: error.message });
  }
};

export const getDreams = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.sub;
    const dreams = await GetDreamsService(userId);
    res.status(200).json({ status: "success", data: dreams });
  } catch (error: any) {
    res.status(500).json({ status: "error", error: error.message });
  }
};

export const getDreamById = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.sub;
    const id = req.params.id;
    if (typeof id !== "string") return res.status(400).json({ status: "error", error: "Invalid ID" });
    
    const dream = await GetDreamByIdService(id, userId);
    res.status(200).json({ status: "success", data: dream });
  } catch (error: any) {
    res.status(404).json({ status: "error", error: error.message });
  }
};

export const updateDream = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.sub;
    const id = req.params.id;
    if (typeof id !== "string") return res.status(400).json({ status: "error", error: "Invalid ID" });

    const updatedDream = await UpdateDreamService(id, userId, req.body);
    res.status(200).json({ status: "success", message: updatedDream });
  } catch (error: any) {
    res.status(404).json({ status: "error", error: error.message });
  }
};

export const deleteDream = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.sub;
    const id = req.params.id;
    if (typeof id !== "string") return res.status(400).json({ status: "error", error: "Invalid ID" });

    const deletedDream = await DeleteDreamService(id, userId);
    res.status(200).json({ status: "success", message: deletedDream });
  } catch (error: any) {
    res.status(404).json({ status: "error", error: error.message });
  }
};
