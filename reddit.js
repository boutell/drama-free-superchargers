const fs = require('fs');

const list = JSON.parse(fs.readFileSync('./allSites.json'));

let count = 0;

const byState = new Map();

for (const site of list) {
  if (site.address.countryId !== 100) {
    continue;
  }
  if (!site.plugs?.nacs) {
    continue;
  }
  if (!site.stalls?.v4) {
    continue;
  }
  if (site.powerKilowatt < 72) {
    continue;
  }
  if (site.status !== 'OPEN') {
    continue;
  }
  if (!site.otherEVs) {
    continue;
  }
  const state = site.address.state;
  const inState = byState.get(state) || [];
  inState.push(site);
  byState.set(state, inState);
  count++;
}

const states = [...byState.keys()].toSorted();

for (const list of byState.values()) {
  list.sort((a, b) => {
    const d = a.address.city.localeCompare(b.address.city, undefined, { sensitivity: 'base' });
    if (d) {
      return d;
    }
    return a.address.street.localeCompare(b.address.street, undefined, { sensitivity: 'base' });
  });
}

for (const state of states) {
  console.log(`➡ ${state}\n`);
  for (const site of byState.get(state)) {
    const hasName = !!site.facilityName;
    console.log(`(${site.plugs.nacs}) ${site.facilityName || site.address.street}`);
    if (hasName) {
      console.log(`${site.address.street}`);
    }
    console.log(`${site.address.city}, ${site.address.state}\n`);
  }
}

console.log(count);
    
  //   "id": 10634,
  //   "locationId": "58570",
  //   "name": "Los Gatos, CA - 15500 Los Gatos Blvd",
  //   "status": "PLAN",
  //   "address": {
  //     "street": "15500 Los Gatos Blvd",
  //     "city": "Los Gatos",
  //     "state": "CA",
  //     "zip": "95032",
  //     "countryId": 100,
  //     "country": "USA",
  //     "regionId": 100,
  //     "region": "North America"
  //   },
  //   "gps": {
  //     "latitude": 37.24235,
  //     "longitude": -121.959606
  //   },
  //   "stallCount": 16,
  //   "counted": true,
  //   "elevationMeters": 106,
  //   "powerKilowatt": 500,
  //   "solarCanopy": false,
  //   "battery": false,
  //   "otherEVs": true,
  //   "statusDays": 9,
  //   "urlDiscuss": true,
  //   "stalls": {
  //     "v4": 16
  //   },
  //   "plugs": {
  //     "nacs": 16
  //   },
  //   "parkingId": 1,
  //   "facilityName": "Tesla Service Center",
  //   "facilityHours": "10 AM–7 PM"
  // },
