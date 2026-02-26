import { User } from '../models/user.model.js';

const registerUser = async (req, res) => {
	try {
		const { username, password, email } = req.body;

		// Basic validation
		if (!username || !password || !email) {
			return res.status(400).json({ message: 'All fields are required' });
		}

		// Check if user already exists
		const userExists = await User.findOne({ email: email.toLowerCase() });
		if (userExists) {
			return res.status(400).json({message: "User already exists"});
		}

		// Create a new user
		const user = await User.create({
			username,
			email: email.toLowerCase(),
			password,
		});

		res.status(201).json({ 
			message: 'User registered successfully', 
			user: { id: user._id, email: user.email, username: user.username }
		});
	
	} catch (error) {
		res.status(500).json({ message: 'Server error', error: error.message });
	}
}

const loginUser = async (req, res) => {
	try {
		
		// Checks if user already exists
		const { email, password } = req.body;

		const user = await User.findOne({ 
			email: email.toLowerCase() 
		});

		// If user doesn't exist
		if (!user) return res.status(400).json({
				message: "User not found"
			});

		// Compares password
		const isMatch = await user.comparePassword(password);
		if (!isMatch) return res.status(400).json({
			message: "Invalid password"
		});

		res.status(200).json({
			message: "Login successful",
			user: {
				id: user._id,
				email: user.email,
				username: user.username
			}
		})
	} catch (error) {
		res.status(500).json({
			message: "Internal server error"
		});
	}
}

const logoutUser = async (req, res) => {
	try {
		const { email } = req.body;

		const user = await User.findOne({
			email
		});

		if (!user) return res.status(400).json({
			message: "User not found"
		});

		res.status(200).json({
			message: "Logout successful"
		});

	} catch (error) {
		res.status(500).json({
			message: "Internal server error", error
		})
	}
}

export {
	registerUser,
	loginUser,
	logoutUser
};