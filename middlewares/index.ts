import jsonwebtoken from 'jsonwebtoken';
import 'dotenv/config'

export const isAuthenticated = (req,res, next) => {
	const authHeader = req.headers.authorization;
	const token = authHeader && authHeader.split(' ')[1];

	jsonwebtoken.verify(token, process.env.JWT_SECRET, (err: any, user: any) => {
		if (err) return res.status(401).json({ success:false, message:'You are not authenticated!' });
		req.user = user
		next()
	})
}