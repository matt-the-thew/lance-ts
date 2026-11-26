/**
 * Interface for lat/lng coordinates
 * @interface CensusCoordinates
 */
export type CensusCoordinates = {
  x: number;
  y: number;
};

/**
 * Interface for a single coordinate pair as {@link CensusCoordinates}
 * and the associated matched address, as {@type string}
 * @interface OneLineAddressMatch
 */

/* API RESULT STRUCTURE
 *
 * (for single address geocoding)

  "result": {
      "input": {...},
    "addressMatches": [{
        "tigerLine": {...},
        "coordinates": {
            "x": NUMBER,
            "y": NUMBER,
        },
        "addressComponents": {...},
      "matchedAddress": "ADDRESS TEXT"
  }] 

  (see https://geocoding.geo.census.gov/geocoder/Geocoding_Services_API.html#_Toc220929672)
*/

// casts to shape of api response "addressMatches", pulling fields we want
export type AddressMatch = {
  coordinates: {
    x: number;
    y: number;
  };
  matchedAddress: string;
};

// casts to the shape of the entire api res, pulling fields we want
// 
export type OneLineAddressResponseObject = {
  result: {
    input: {
      address: string;
    };
    // this must be an Array, since the matches are an iterable
    // of unknown length.
    addressMatches: Array<AddressMatch>;
  };
};
