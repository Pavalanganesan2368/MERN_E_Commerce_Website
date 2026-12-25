import { CORS_WHITELIST } from "./corsLister.js";

const corsAllowed = {
  origin: (origin, callback) => {
    if (CORS_WHITELIST.indexOf(origin) !== -1 || !origin) {
      callback(null, true);
    } else {
      callback(new Error("CORS NOT ALLOWED!"));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200,
}

export default corsAllowed;