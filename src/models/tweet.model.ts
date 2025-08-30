import mongoose from "mongoose";

interface ITweet extends mongoose.Document {
    content: string;    
    owner: mongoose.Types.ObjectId;
}

const tweetSchema = new mongoose.Schema<ITweet>({
    content: { type: String, required: true, trim: true, index: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
}, {
    timestamps: true,
});

const Tweet = mongoose.models?.Tweet || mongoose.model<ITweet>("Tweet", tweetSchema);
export default Tweet;