import express from 'express';

import { getAllUsers,
		 getAllUsersByRole,
		 getAllUsersBySubRole,
		 getOneUser } from '../controllers/user/user.getter';

import {
	userLogin,
	userRegister,
	userConfirmation,
	userDelete,
	userUpdate,
} from '../controllers/user/user.setter';

import { isAuthenticated } from '../middlewares/index'

const router = express.Router();

// Getter
router.get('/users', getAllUsers);
router.get('/users/:id', getOneUser);
router.get('/users/role/:role', getAllUsersByRole);
router.get('/users/subrole/:subrole', getAllUsersBySubRole);

// Setter
router.post('/auth/login', userLogin);
router.post('/users', userRegister);
router.post('/users/confirm', isAuthenticated, userConfirmation);

router.patch('/users', isAuthenticated, userUpdate);

router.delete('/users', isAuthenticated, userDelete);

export default router;
