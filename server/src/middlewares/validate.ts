import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";
import { APIErrorCommon } from "../types/Error.js";

// Middleware za validaciju ulaznih podataka koristeći Zod šemu
export const validate =
  (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
    try {
      // Validate AND replace the body with Zod's parsed result: fields that are not
      // in the schema (e.g. "id", "creator") are stripped, so controllers only ever
      // see the fields the schema allows (protection against mass assignment).
      req.body = schema.parse(req.body);
      next(); // Nastavljamo dalje ako je validacija uspešna
    } catch (err) {
      const error: APIErrorCommon = {
        failed: true,
        code: "INVALID_DATA",
        extra: err.issues
      }
      return res.status(400).json(error); // Vraćamo grešku ako validacija nije uspela
    }
};