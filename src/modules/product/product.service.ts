import { Request, Response } from "express";
import { pool } from "../../plugins/postgress";

interface IBody {
  id?: number;
  title: string;
  image: string;
  price: number;
  created_at?: number;
}

export const postProductService = async (body: IBody) => {
  try {
    const response = await pool.query(
      "INSERT INTO product (title, image, price) VALUES ($1, $2, $3) RETURNING *",
      [body.title, body.image, body.price]
    );
    return response.rows[0];
  } catch (error) {
    throw error;
  }
};

export const getProductService = async () => {
  try {
    const response = await pool.query("SELECT * FROM product");
    return response.rows;
  } catch (error) {
    throw error;
  }
};

export const deleteProductService = async (id: string) => {
  try {
    const response = await pool.query(
      "DELETE FROM product WHERE id = $1 RETURNING *",
      [id]
    );
    return response.rows[0];
  } catch (error) {
    throw error;
  }
};

export const getOneProductService = async (id: string) => {
  try {
    const response = await pool.query(
      "SELECT * FROM product WHERE id = $1",
      [id]
    );
    if(!response.rows[0]) {
        throw new Error("product is not defined")
    }
    return response.rows
  } catch (error) {
    throw error
  }
};

// export const patchProductService = async (id:string, updatedProduct: Partial<IBody>) => {
//     try {
        
//         const response = await pool.query("UPDATE product SET $1 = $2 WHERE id = $3", [updatedProduct.price, 1000, id])
//     } catch (error) {
//         throw error
//     }
// 
