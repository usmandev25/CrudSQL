import { Request, Response } from "express";
import { deleteProductService, getOneProductService, getProductService, postProductService } from "./product.service";

export const postProduct = async (
  req: Request<{}, {}, { title: string; image: string; price: number }>,
  res: Response
) => {
  try {
    const body = req.body;
    const response = await postProductService(body);
    res.status(201).json({
      message: "post product succesfully",
      success: true,
      data: response,
    });
  } catch (error: any) {
    res.status(404).send(error.message);
  }
};

export const getProduct = async (
  req: Request<{}, {}, { title: string; image: string; price: number }>,
  res: Response
) => {
    try {
        const response = await getProductService()
        res.status(200).json({
            message: "get products successfully",
            success: true,
            data: response
        })
    } catch (error:any) {
        res.status(400).send(error.message)
    }
};

export const deleteProduct = async (req:Request<{id: string}>, res:Response) => {
    try {
        const id = req.params.id
        const response = await deleteProductService(id)
        res.status(200).json({
            message: "delete is successfully",
            success: true,
            data: response
        })
    } catch (error: any) {
        res.status(400).send(error.message)
    }
}

export const getOneProduct = async (req: Request<{id:string}>, res: Response) => {
    try {
        const id = req.params.id
        const response = await getOneProductService(id)
        res.status(200).json({
            message: "get one product successfully",
            success: true,
            data: response 
        })
    } catch (error: any) {
        res.status(404).send(error.message)
    }
}

export const patchProduct = async (req: Request<{id:string}>, res: Response) => {
    try {
        const id = req.params.id
    } catch (error) {
        
    }
}


