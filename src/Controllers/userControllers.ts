import bcrypt from 'bcrypt';
import { Request, Response } from "express";
import {User} from '../Model/Model'


export const getUsers = async (req: Request, res:Response) => {
    try {
        const Users = await User.findAll();
        res.json(Users)
    }catch(err){
        console.error(err);
        res.status(500).json({error:"Ошибка при получении"})
    }
};
export const createUser = async(req:Request, res:Response) => {
    const {name,password} = req.body
    const hashPassword = await bcrypt.hash(password,12)
    const user = await User.create({
        name,
        password:hashPassword})
    res.json(201).json(user)
}
export const login = async(req:Request, res:Response) => {
    const {name, password} = req.body;
    const loginUser = await User.findOne({where: {name}})
    res.json(loginUser)
}