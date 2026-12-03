import mongoose from "mongoose";

export async function connect(url = null, options = {}) {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const targetUrl = url || process.env.DB_LOCAL;
  if (!targetUrl) {
    throw new Error("Aucune URL MongoDB ou process.env.DB_LOCAL est fournie");
  }

  await mongoose.connect(targetUrl, options);
  return mongoose.connection;
}