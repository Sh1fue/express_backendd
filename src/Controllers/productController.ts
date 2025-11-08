import { Response, Request } from "express";
import { Product } from "../Model/Model";


export const getAllProducts = async(req:Request, res:Response) => {
    const product = await Product.findAll();
    res.json(product)
}
export const createProduct = async(req:Request, res:Response) => {
    const {name,price,description} = req.body
    const product = await Product.create({name,price,description})
    res.status(201).json(product)
} 
export const deleteProduct = async(req:Request, res:Response) => {
    const {id} = req.body;
    
}