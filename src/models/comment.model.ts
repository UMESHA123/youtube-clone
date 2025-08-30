import mongoose from "mongoose";

export interface IComment extends mongoose.Document {
    content: string;
    owner: mongoose.Types.ObjectId;
    video: mongoose.Types.ObjectId;
}

const commentSchema = new mongoose.Schema<IComment>({
    content: { type: String, required: true, trim: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    video: { type: mongoose.Schema.Types.ObjectId, ref: "Video", required: true },
}, {
    timestamps: true,
});

const Comment = mongoose.models?.Comment || mongoose.model<IComment>("Comment", commentSchema);
export default Comment;