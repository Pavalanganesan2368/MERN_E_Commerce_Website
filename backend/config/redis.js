import dotenv from 'dotenv';
dotenv.config()
import Redis from "ioredis";

const redis = new Redis(process.env.UPSTASH_REDIS_URL);

redis.on("connect", () => {
    console.log("✅ Redis Connected");
});

redis.on("error", (err) => {
    console.error("Redis Error:", err.message);
});

export default redis;