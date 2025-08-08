import { Request, Response } from 'express';
import { db } from '../../database/db';
import { users } from '../../database/schema'
import { eq } from 'drizzle-orm';

export const getOneUser = async (req: Request,res: Response): Promise<void> => {
	const usersTable:{[key:string]:string|number|boolean}[] = await db.select(
	  {
		  id:users.id,
		  fullName:users.fullName,
		  email:users.email,
		  phone:users.phone,
		  role:users.role,
		  subRole:users.subRole,
		  apartmentId:users.apartmentId,
		  isActive:users.isActive,
		  createdAt:users.createdAt,
		  updatedAt:users.updatedAt,
	  }
	).from(users).where(eq(users.id, req.params.id))

	res.status(200).json({success:true, data:usersTable})
}

export const getAllUsers = async (req: Request,res: Response): Promise<void> => {
	const usersTable:{[key:string]:string|number|boolean}[] = await db.select(
	  {
		  id:users.id,
		  fullName:users.fullName,
		  email:users.email,
		  phone:users.phone,
		  role:users.role,
		  subRole:users.subRole,
		  apartmentId:users.apartmentId,
		  isActive:users.isActive,
		  createdAt:users.createdAt,
		  updatedAt:users.updatedAt,
	  }
	).from(users)

	res.status(200).json({success:true, data:usersTable})
}

export const getAllUsersByRole = async (req: Request,res: Response): Promise<void> => {
	const usersTable:{[key:string]:string|number|boolean}[] = await db.select(
	  {
		  id:users.id,
		  fullName:users.fullName,
		  email:users.email,
		  phone:users.phone,
		  role:users.role,
		  subRole:users.subRole,
		  apartmentId:users.apartmentId,
		  isActive:users.isActive,
		  createdAt:users.createdAt,
		  updatedAt:users.updatedAt,
	  }
	).from(users).where(eq(users.role, req.params.role))
	res.status(200).json({success:true, data:usersTable})
}

export const getAllUsersBySubRole = async (req: Request,res: Response): Promise<void> => {
	const usersTable:{[key:string]:string|number|boolean}[] = await db.select(
	  {
		  id:users.id,
		  fullName:users.fullName,
		  email:users.email,
		  phone:users.phone,
		  role:users.role,
		  subRole:users.subRole,
		  apartmentId:users.apartmentId,
		  isActive:users.isActive,
		  createdAt:users.createdAt,
		  updatedAt:users.updatedAt,
	  }
	).from(users).where(eq(users.subRole, req.params.subrole))
	res.status(200).json({success:true, data:usersTable})
}