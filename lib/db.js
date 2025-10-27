import mongoose from "mongoose";

const dbLocalUri = process.env.DB_LOCAL_URI

if(!dbLocalUri) throw new Error("Please define MONGODB_URI in .env.local");

let cached = global.mongoose;

if(!cached) cached = global.mongoose = {conn:null, promise:null}

export async function dbConection(){
    if(cached.conn) return cached.conn;


        if(!cached.promise){
        cached.promise = mongoose.connect(dbLocalUri)
        .then((mongoose) => mongoose)
    }

      cached.conn = await cached.promise;
      return cached.conn;

}