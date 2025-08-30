import { Connection } from "mongoose";

declare global {
    var global: {
        mongoose: {
            conn: Connection | null;
            promise: null | Promise<Connection> | null
        };
    }
}

export {};
