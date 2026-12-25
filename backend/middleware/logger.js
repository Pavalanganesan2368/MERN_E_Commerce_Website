import { format } from 'date-fns';
import path from 'path';
import { v4 as uuid }  from "uuid"
import fileSystem from 'fs/promises';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.join(__filename);

const loggerFile = async (fileName, reqHeaders, reqUrl, reqMethod) => {

  try {
    const loggerFolder = path.join(__dirname, "..", "..", "Logger");
    if (!fs.existsSync(loggerFolder)) {
      await fileSystem.mkdir(loggerFolder);
    }
    const timeLog = `${uuid()}\t${format(new Date(), "dd MM yyyy HH:MM:SS")}\t${reqHeaders}\t${reqUrl}\t${reqMethod}\n`;
    await fileSystem.appendFile(path.join(loggerFolder, fileName), timeLog);
    console.log("Log Written Successfully!");

    console.log(__dirname);
  } catch (error) {
    console.log(error.message);
  }

}

export default loggerFile;