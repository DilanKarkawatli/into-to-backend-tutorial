import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";

// ER Diagram for authentication
const userSchema = new Schema(
	{
		username: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			trim: true,
			minLength: 1,
			maxLength: 20,
		},
		password: {
			type: String,
			required: true,
			minLength: 4,
			maxLength: 40,
		},
		email: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			trim: true,
			match: /^\S+@\S+\.\S+$/,
		},
	},
	{
		timestamps: true
	}
)

// Hashes password before saving
userSchema.pre("save", async function (next) {
	if (!this.isModified("password")) return;
	this.password = await bcrypt.hash(this.password, 10);

});

// Compare passwords
userSchema.methods.comparePassword = async function (password) {
	return await bcrypt.compare(password, this.password)
}

export const User = mongoose.model("User", userSchema)