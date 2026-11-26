import { Geocoder } from "../src/geocoder.js";
import { describe, it, expect, expectTypeOf, vi, beforeEach, afterEach } from "vitest";
import { OneLineAddressResponseObject, AddressMatch } from "../src/types.js";

describe("test results with mocked node:fetch", () => {

    /* set up a mock for node:fetch with vitest */

    const fetchMock = vi.fn();
    const geocoder = new Geocoder();
    
    beforeEach(() => {
        vi.stubGlobal("fetch", fetchMock);
        fetchMock.mockResolvedValue({
            ok: true,
            json: async () => ({
                result: {
                    input: {
                        address: "1600 Pennsylvania Ave NW, Washington, DC"
                    },
                    addressMatches: [
                        {
                            coordinates: { x: -77.0365, y: 38.8977 },
                            matchedAddress: "1600 Pennsylvania Ave NW, Washington, DC",
                        },
                    ],
                },
            }),
        } as Response);
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        vi.resetAllMocks();
    });

        /*
          all get_oneline_address_matches calls can call nonsense params,
          since mocked data is returned regardless. This is included to
          remind the reader that this IS mocked, dummy data and not actual
          API calls.
        */

    
    it("should return a result for a known address", async () => {
        const data = await geocoder.get_oneline_address_matches("foo");

        expect(data).toBeTruthy();
    });

    
    it("should return lat/lng coordinates when response includes a match", async () => {
        const data = await geocoder.get_oneline_address_matches("fuzz");

        expect(data![0].coordinates).toBeTruthy();
    });

    
    it("should have correct coordinate data for known-good address", async () => {
        const data = await geocoder.get_oneline_address_matches("bar");
        expect(data![0].coordinates).toEqual({
            x: -77.0365,
            y: 38.8977,
        });
    });


    it("should correctly parse the matched address", async () => {
        const data = await geocoder.get_oneline_address_matches(
            "baz"
        );
        expect(data![0].matchedAddress).toEqual(
            "1600 Pennsylvania Ave NW, Washington, DC",
        );
    });

    
    it("should call fetch once per response", async () => {
        const data = await geocoder.get_oneline_address_matches("foo");
        expect(fetchMock).toHaveBeenCalledOnce();
    });
});

