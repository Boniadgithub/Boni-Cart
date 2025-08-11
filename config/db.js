import mongoose from "mongoose";
import { cache } from "react";

let cached = global.mongoose;

if(!cached){
    cached. global.mongoose={conn:null, promise:null }
}
async function connectionDB() {
    if(cached.conn){
        return cached.conn;
    }
    if(!cached.promise){
        const opts={
            bufferCommands:false
        }
        cached.promise= mongoose.connect(`${Process.env.MONGODB_URI}quickcarts`,opts).then(mongoose=>{
            return mongoose
        })
    }
    
    cached.conn= await cached.promise
    return cached.conn
}
export default connectDB