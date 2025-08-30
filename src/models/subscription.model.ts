import mongoose from "mongoose";

interface ISubscription extends mongoose.Document {
    subscriber: mongoose.Types.ObjectId;
    channel: mongoose.Types.ObjectId;
}
const subscriptionSchema = new mongoose.Schema<ISubscription>({
    subscriber: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    channel: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
}, {
    timestamps: true,
});

const Subscription = mongoose.models?.Subscription || mongoose.model<ISubscription>("Subscription", subscriptionSchema);
export default Subscription;