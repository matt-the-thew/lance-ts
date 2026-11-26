import * as fs from "node:fs";
import * as path from "node:path";
import * as readline from "node:readline";

/**
 * Generates FormData from a file, according to census geocoder specs
 * @param {string} filePath
 * @returns {FormData} Formatted form data, converting the file into a {Blob}
0 */
export function _createFormData(filePath: string): FormData | undefined {
  const fileBuffer = fs.readFileSync(filePath);
  if (!fileBuffer) throw new Error(`Unable to read file ${filePath}`);

  // build the formData object
  const blob = new Blob([fileBuffer], { type: "text/plain" });
  const formData = new FormData();

  // add the file blob and path
  // NOTE: removed path.basename(filePath) as third param below,
  // if this breaks everything, add it back. Apparently this was
  // the only instance of node:path being called, so it was probably important?

  formData.append("addressFile", blob);

  // add data the Census Geocoding API needs to the formData
  formData.append("benchmark", "Public_AR_Current");
  formData.append("returntype", "location");

  return formData;
}

/**
 * Opens a ReadStream and uses readline to count lines
 * @param filePath
 * @returns Promise<number>
 */
export async function _getLineCount(filePath: string): Promise<number> {
  // create file stream and readline instance
  const fileStream: fs.ReadStream | undefined = fs.createReadStream(filePath);
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity,
  });

  // init counter variable and increment with every "line" event
  let lineCount = 0;
  rl.on("line", () => {
    lineCount++;
  });
  return lineCount;
}
