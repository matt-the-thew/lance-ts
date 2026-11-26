/*
 * The new, single geocoder class.
 * There's no reason that there should be separate geocoders for batch/single-line;
 * import cost for the small amount of logic required to parse csv files is
 * negligible and can be outsourced to lib/
 *
 * Important difference between batch and single addr geocoding
 * is that batch takes a file blob, from a .csv file to a different
 * endpoint, and single addr takes only the formData of the actual
 * addr string.
 * */

import type {
  AddressMatch,
  OneLineAddressResponseObject,
} from "./types.js";
import { _createFormData, _getLineCount } from "./file_parsing.js";
import * as fs from "node:fs";
import * as readline from "node:readline";

/**
 * Main API surface for the geocoding API.
 * Contains methods to fetch single-line address results,
 * and pulls in file handling utility functions from file_parsing.ts
 * to handle Blobbing a CSV of addresses for batch requests.
 */
export class Geocoder {
  // csv Endpoint takes a POST req with CSV file blob body.
  csvEndpoint: string =
    "https://geocoding.geo.census.gov/geocoder/locations/addressbatch";

  // string Endpoint takes URL parameters after the ? operator, appended to the url.
  batchEndpoint: string =
    "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?";

  /**
   * @param address - A String representing a single-line address
   * @returns {@link SingleAddressResponseObject} or undefined
   *
   */
  async get_oneline_address_matches(
    address: string,
  ): Promise<Array<AddressMatch> | null> {
    //format parameters to use latest census data
    const params = new URLSearchParams({
      address,
      benchmark: "Public_AR_Current", // uses whatver the latest benchmark is
      format: "json",
    });

    const response: Response = await fetch(
      `${this.batchEndpoint}${params}`,
    );
    //fetch API endpoint with params appended

    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

    const data = (await response.json()) as OneLineAddressResponseObject;
    const matches: AddressMatch[] | undefined =
      data.result?.addressMatches;

    if (matches[0]) {
      return data.result.addressMatches;
    } else {
      console.log(`No matches found for: ${address}`);
      return null;
    }
  }

  // NOTE: everything in this function might have to be reconsidered,
  // since it currently does NOT make the inputFilePath an absolute path
  async get_batch_address_matches(
    inputFilePath: string,
    outputFilePath: string,
  ) {
    // check that input file is below the 10,000 line limit
    if ((await _getLineCount(inputFilePath)) > 9999) {
      throw new Error(
        `${inputFilePath} is greater than 9,999 lines. The batch geocoding limit is 10,000 lines per file.`,
      );
    }

    // build out formData from input file
    const formData: FormData | undefined = _createFormData(inputFilePath);
    if (!formData) {
      throw new Error(`Error creating FormData from ${inputFilePath}`);
    }

    // make the request
    const response = await fetch(this.csvEndpoint, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

    const responseText = await response.text();

    fs.writeFileSync(outputFilePath, responseText);
    console.log(`Saved to ${outputFilePath}`);
  }
}
