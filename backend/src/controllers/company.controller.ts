import { Request, Response } from "express";
import pool from "../config/db";
import { Company, Shareholder } from "../types/types";

export const createCompany = async (req: Request, res: Response) => {
  try {
    const { name, number_of_shareholders, total_capital } = req.body as Company;

    if (
      !name ||
      number_of_shareholders === undefined ||
      total_capital === undefined
    ) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const result = await pool.query(
      `INSERT INTO companies (name,number_of_shareholders,total_capital, status) VALUES ($1, $2, $3, 'DRAFT') RETURNING *`,
      [name, number_of_shareholders, total_capital],
    );

    res.status(201).json(result.rows[0] );
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to create a company" });
  }
};

export const addShareholders = async (req: Request, res: Response) => {
  const client = await pool.connect();
  const companyId = parseInt(req.params.id as string);
  const shareholders = req.body as Shareholder[];

  if (!companyId || !Array.isArray(shareholders) || shareholders.length === 0) {
    return res
      .status(400)
      .json({ error: "Company ID and at least one shareholder are required" });
  }

  try {
    await client.query("BEGIN");

    for (const shareholder of shareholders) {
      const { first_name, last_name, nationality } = shareholder;
      if (!first_name || !last_name || !nationality) {
        await client.query("ROLLBACK");
        return res.status(400).json({
          error:
            "Each shareholder must have first_name, last_name, and nationality",
        });
      }

      await client.query(
        `INSERT INTO shareholders (company_id, first_name, last_name, nationality)
         VALUES ($1, $2, $3, $4)`,
        [companyId, first_name, last_name, nationality],
      );
    }

    await client.query(
      `UPDATE companies SET status = 'COMPLETED' WHERE id = $1`,
      [companyId],
    );

    await client.query("COMMIT");
    res.json({ message: "Shareholders added, company status updated." });
  } catch (err) {
    await client.query("ROLLBACK");
    console.error(err);
    res.status(500).json({ error: "Failed to add shareholders" });
  } finally {
    client.release();
  }
};


export const getCompanyById = async (req: Request, res: Response) => {
  try {
    const companyId = parseInt(req.params.id as string);
    if (isNaN(companyId)) {
      return res.status(400).json({ error: "Invalid company ID" });
    }

    const result = await pool.query<Company & { shareholders: Shareholder[] }>(`
      SELECT 
        c.*, 
        COALESCE(
          json_agg(s.*) FILTER (WHERE s.id IS NOT NULL),
          '[]'
        ) AS shareholders
      FROM companies c
      LEFT JOIN shareholders s ON c.id = s.company_id
      WHERE c.id = $1
      GROUP BY c.id
    `, [companyId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Company not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to get company" });
  }
};

export const getAllCompanies = async (_req: Request, res: Response) => {
  try {
    const result = await pool.query<Company & { shareholders: Shareholder[] }>(`
      SELECT 
        c.*, 
        COALESCE(
          json_agg(s.*) FILTER (WHERE s.id IS NOT NULL),
          '[]'
        ) AS shareholders
      FROM companies c
      LEFT JOIN shareholders s ON c.id = s.company_id
      GROUP BY c.id
      ORDER BY c.created_at DESC
    `);

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to get companies" });
  }
};