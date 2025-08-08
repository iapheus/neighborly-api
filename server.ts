import express from 'express';
import UserRoute from './routes/user.route';
import { pool } from './database/db';

const app = express();
const PORT:number = 3000;

app.use(express.json());
app.use('/api/', UserRoute);

(async () => {
	try {
		await pool.query('SELECT 1');
		console.log('Database connected!');

		pool.on('error', (error) => {
			console.error(`Idle client error: ${error.message}`);
		});

		app.listen(PORT, '0.0.0.0', (error) => {
			if (!error) {
				console.log(`Server listening on port ${PORT}!`);
			} else {
				console.error(`Server error: ${error.message}`);
			}
		});

	} catch (error: any) {
		console.error(`Database connection failed: ${error.message}`);
	}
})();


