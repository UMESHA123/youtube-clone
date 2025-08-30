import mongoose from "mongoose";

interface IPlaylist extends mongoose.Document {
    name: string;
    description: string;
    owner: mongoose.Types.ObjectId;
    videos: mongoose.Types.ObjectId[];
}

const playlistSchema = new mongoose.Schema<IPlaylist>({
    name: { type: String, required: true, trim: true, index: true },
    description: { type: String, required: true, trim: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    videos: [{ type: mongoose.Schema.Types.ObjectId, ref: "Video" }],
}, {
    timestamps: true,
});

const Playlist = mongoose.models?.Playlist || mongoose.model<IPlaylist>("Playlist", playlistSchema);
export default Playlist;