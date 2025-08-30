import mongoose from "mongoose";

export interface IVideo extends mongoose.Document {
    videofile: string;
    thumbnail: string;
    title: string;
    description: string;
    duration: number;
    views: number;
    isPublished: Boolean;
    owner: mongoose.Types.ObjectId;
}

const videoSchema = new mongoose.Schema<IVideo>({
    videofile: { type: String, required: true },
    thumbnail: { type: String, required: true },
    title: { type: String, required: true, trim: true, index: true },
    description: { type: String, required: true, trim: true },
    duration: { type: Number, required: true },
    views: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: false },
    owner: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
}, {
    timestamps: true,
});

const Video = mongoose.models?.Video || mongoose.model<IVideo>("Video", videoSchema);
export default Video;