# Lance-TS

Turn U.S. addresses into latitude/longitude coordinates using the free [Census Bureau Geocoder](https://geocoding.geo.census.gov/geocoder/). Strongly-typed, totally node-native.

[Read the docs](https://matt-the-thew.github.io/lance-ts/)

## An Opinionated TypeScript client for the U.S. Census Geocoder API

Are you tired of expensive geocoding costs? Me too. I wrote this tool for 
Roastly, when I was faced with the significant budget issue of geocoding
large numbers of street addresses to coordinates with traditional 
vendors. 

## What the heck is a TIGER/Line Geodatabase, Anyway?

Great question. I didn't know about this until I poked around with government
data for a while.

TIGER/Line Geodatabases are "spatial extracts from the Census Bureau's Master
Address File/Topologically Integrated Georaphic Encoding and Referencing
(MAF/TIGER) System for use with geographic information systems (GIS)" see 
the [source](https://www.census.gov/geographies/mapping-files/time-series/geo/tiger-geodatabase-file.html).

These geodatabases are **not rooftop accurate**, so if you're doing some 
Jason Bourne-esque programming you might have to drop some green on the more 
traditional vendors formerly mentioned. However, access to them **is 
completely free**. This tradeoff is why I opted for them.

---

- **Free**! —  no API key, no account, no rate limits
- **Official Data**! —  Enjoy the crisp, bureaucratic flavor of government data!
- **Lightweight** —  no HTTP library dependencies; uses node-native `fetch`

---

## Installation

```bash
# pnpm (recommended)
pnpm add lance-ts

# npm
npm install lance-ts

# yarn
yarn add lance-ts
```

Requires **Node.js 18+** (for native `fetch`).

---

## Quick Start

```ts
import { Geocoder } from "lance-ts";

const geocoder = new Geocoder();

const result = await geocoder.get_one_line_address_result(
  "1600 Pennsylvania Avenue NW, Washington, DC 20500"
); 
```

---

## Getting Started 

```bash
# Install dependencies
pnpm install

# Run tests
pnpm test

# Run tests with UI
pnpm test --ui
```

### Project Structure

```bash
lance-ts/
|--src/   # TypeScript source
|--dist/  # Compiled output (generated)
|--tsconfig.json
|--package.json
```
---

## If you want to check out more TIGER/Line GeoDBs, or read about the Census Bureau

- [Census Geocoder Web Interface](https://geocoding.geo.census.gov/geocoder/)
- [Census Geocoder API Docs](https://www.census.gov/programs-surveys/geography/technical-documentation/complete-technical-documentation/census-geocoder.html)
- [MAF/TIGER Database Overview](https://www.census.gov/geographies/mapping-files/time-series/geo/tiger-line-file.html)

---

## License

ISC © [matt-the-thew](https://github.com/matt-the-thew)
