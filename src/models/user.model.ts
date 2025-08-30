import mongoose, { Schema, models } from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export interface IUser extends mongoose.Document {
    username: string;
    email: string;
    fullName: string;
    avatar: string;
    coverImage: string;
    watchHistory?: mongoose.Types.ObjectId;
    password: string;
    refreshToken: string
}

const userSchema = new mongoose.Schema<IUser>({
    username: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    fullName: { type: String, required: true, trim: true, index: true },
    avatar: { type: String, required: true },
    coverImage: { type: String, required: true },
    watchHistory: { type: Schema.Types.ObjectId, ref: "Video" },
    password: { type: String, required: [true, 'Password is required'] },
    refreshToken: {
        type: String,
        default: "",
    }
}, {
    timestamps: true,
});

userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) {
        return next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

userSchema.methods.isPasswordCorrect = async function(password: string){
    return await bcrypt.compare(password, this.password)
}

const User = models?.User || mongoose.model<IUser>("User", userSchema);
export default User;

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret_key";

export const generateToken = (user: IUser) => {
    return jwt.sign(
        {
            id: user._id,
            username: user.username,
            email: user.email,
        },
        JWT_SECRET,
        { expiresIn: "365d" }
    );
};

export const generateRefreshToken = (user: IUser) => {
    return jwt.sign(
        {
            id: user._id,
            username: user.username,
            email: user.email,
        },
        JWT_SECRET,
        { expiresIn: "365d" }
    );
};

export const verifyToken = (token: string) => {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (error) {
        return null;
    }
};  

