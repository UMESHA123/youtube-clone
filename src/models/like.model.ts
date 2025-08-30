import mongoose from "mongoose";

export interface ITweet extends mongoose.Document {
    vodio: mongoose.Types.ObjectId;
    comment: mongoose.Types.ObjectId;
    tweet: mongoose.Types.ObjectId;
    likedBy: mongoose.Types.ObjectId;
}

const likeSchema = new mongoose.Schema<ITweet>({
    vodio: { type: mongoose.Schema.Types.ObjectId, ref: "Video" },
    comment: { type: mongoose.Schema.Types.ObjectId, ref: "Comment" },
    tweet: { type: mongoose.Schema.Types.ObjectId, ref: "Tweet" },
    likedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
}, {
    timestamps: true,
});

const Like = mongoose.models?.Like || mongoose.model<ITweet>("Like", likeSchema);
export default Like;