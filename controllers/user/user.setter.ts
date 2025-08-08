import { Request, Response } from 'express';
import { db } from '../../database/db';
import { users } from '../../database/schema';
import {and, eq} from 'drizzle-orm';
import 'dotenv/config';
import jsonwebtoken from 'jsonwebtoken';
import bcrypt from 'bcrypt';

const bcrypt_salt:number = 10;
const allowedUpdateFields:string[] = ['fullName', 'email', 'password', 'phone', 'role', 'subRole', 'apartmentId', 'isActive']

// Logic +
export const userLogin = async (req: Request, res: Response): Promise<void> => {
	const { fullName, phone, password } = req.body;
	if ((fullName || phone) && password) {
		const user = await db.select()
		  .from(users)
		  .where(fullName ? eq(users.fullName,fullName): eq(users.phone, phone))

		switch (user.length){
			case 0:
				res.status(204).json({success:false, message:'User did not exist'});
				break;
			case 1:
				const payload = {id:user[0].id,
					fullName:user[0].fullName,
					email:user[0].email,
					phone:user[0].phone,
					role:user[0].role,
					subRole:user[0].subRole,
					apartmentId:user[0].apartmentId,
					isActive:user[0].isActive}
				bcrypt.compare(password, user[0].password, (err, result) => {
					if (result) {
						const token = jsonwebtoken.sign(payload, process.env.JWT_SECRET, {expiresIn: '1w'});
						res.status(200).json({success:true, data:token})
					} else {
						res.status(401).json({success:false, message:'Password wrong'});
					}
				});
				break;
			default:
				res.status(400).json({success:false, message:'Try again with phone number.'});
				break;
		}
	}
}

// Logic +
export const userRegister = async (req: Request, res: Response): Promise<void> => {
	const {fullName, email, password, phone, role, subRole, apartmentId, isActive} = req.body;

	if(fullName && phone && role && isActive){
		try {
			const isUserExist = await db.select().from(users).where(eq(users.phone,phone))
			if(isUserExist.length == 0){
				const __:typeof users.$inferInsert = {
					fullName,
					email,
					password:await bcrypt.hash(password, bcrypt_salt),
					phone,
					role,
					subRole,
					apartmentId,
					isActive
				}
				await db.insert(users).values(__)
				res.status(200).json({success:true, message:'User successfully registered'});
			}
			else {
				res.status(409).json({success:false, message:'User already exist'});
			}
		}catch (e) {
			console.log(e)
		}
	}

}

// Logic ++
export const userUpdate = async (req: Request, res: Response): Promise<void> => {
	const isUserExist = await db.select().from(users).where(eq(users.id,req.user.id));
	if(req.body && isUserExist.length == 1){
		let updatedFields = Object.fromEntries(
		  Object.entries(req.body).filter(
			([key, value]) => allowedUpdateFields.includes(key) && value !== undefined && value !== null
		  )
		);

		['isActive', 'apartmentId', 'role', 'subRole'].forEach((key) => {
			if (updatedFields[key] !== undefined) {
				// TODO
				console.log(`${key} was noticed to the manager...`);
				delete updatedFields[key];
			}
		});

		await db.update(users).set(updatedFields).where(eq(users.id,req.user.id))
		res.status(200).json({success:true,  message:'User successfully updated'});
	}
	else {
		res.status(400).json({success:false, message:'Fill the fields for user update'});
	}
}

// TODO
export const userConfirmation = async (req: Request, res: Response): Promise<void> => {

}

// Logic +
export const userDelete = async (req: Request, res: Response): Promise<void> => {
	const { id, phone } = req.body;

	if( (id == req.user.id && phone == req.user.phone) || (req.user.role == 'manager') ){
		const isUserExist =  await db.select().from(users).where(and(eq(users.id,id),eq(users.phone,phone)))
		switch (isUserExist.length == 1) {
			case true:
				await db.delete(users).where(and(eq(users.id,id),eq(users.phone,phone)))
				res.status(200).json({success:true, message:'User successfully deleted'});
				break;
			case false:
				res.status(404).json({success:false, message:'User not found'});
		}
	}
	else {
		res.status(401).json({success:false, message:'You aren\'t authenticated to delete someone.'});
	}
}