const STATES = [
  ['AL', 'Alabama'], ['AK', 'Alaska'], ['AZ', 'Arizona'], ['AR', 'Arkansas'], ['CA', 'California'],
  ['CO', 'Colorado'], ['CT', 'Connecticut'], ['DE', 'Delaware'], ['DC', 'District of Columbia'],
  ['FL', 'Florida'], ['GA', 'Georgia'], ['HI', 'Hawaii'], ['ID', 'Idaho'], ['IL', 'Illinois'],
  ['IN', 'Indiana'], ['IA', 'Iowa'], ['KS', 'Kansas'], ['KY', 'Kentucky'], ['LA', 'Louisiana'],
  ['ME', 'Maine'], ['MD', 'Maryland'], ['MA', 'Massachusetts'], ['MI', 'Michigan'], ['MN', 'Minnesota'],
  ['MS', 'Mississippi'], ['MO', 'Missouri'], ['MT', 'Montana'], ['NE', 'Nebraska'], ['NV', 'Nevada'],
  ['NH', 'New Hampshire'], ['NJ', 'New Jersey'], ['NM', 'New Mexico'], ['NY', 'New York'],
  ['NC', 'North Carolina'], ['ND', 'North Dakota'], ['OH', 'Ohio'], ['OK', 'Oklahoma'], ['OR', 'Oregon'],
  ['PA', 'Pennsylvania'], ['RI', 'Rhode Island'], ['SC', 'South Carolina'], ['SD', 'South Dakota'],
  ['TN', 'Tennessee'], ['TX', 'Texas'], ['UT', 'Utah'], ['VT', 'Vermont'], ['VA', 'Virginia'],
  ['WA', 'Washington'], ['WV', 'West Virginia'], ['WI', 'Wisconsin'], ['WY', 'Wyoming'],
];

const EXPERIENCE = [
  ['lt6m', 'Less than 6 months'],
  ['6-12m', '6–12 months'],
  ['1-2y', '1–2 years'],
  ['2-5y', '2–5 years'],
  ['5y+', '5+ years'],
];

const SAP_STATUS = [
  ['never', 'Never in the SAP program'],
  ['completed', 'Completed SAP'],
  ['current', 'Currently in SAP'],
];

const JOB_PREF = [
  ['cpm', 'Company driver (CPM)'],
  ['ltp', 'Lease purchase (LTP)'],
  ['both', 'Open to both'],
];

const CONTACT_METHODS = [
  ['call', 'Phone call'],
  ['text', 'Text message'],
  ['email', 'Email'],
];

const JOB_TYPES = [
  ['cpm', 'Company driver · CPM'],
  ['ltp', 'Lease purchase'],
];

const ROUTE_TYPES = ['OTR', 'Regional', 'Dedicated', 'Local'];
const EQUIPMENT = ['Dry Van', 'Reefer', 'Flatbed', 'Tanker', 'Intermodal', 'Car Hauler'];
const PAY_UNITS = [
  ['mile', 'per mile'],
  ['week', 'per week'],
  ['year', 'per year'],
  ['percent', '% of linehaul'],
];
const DRIVERS_NEEDED = ['1–5', '6–15', '16–50', '50+'];
const FLEET_SIZES = ['1–10 trucks', '11–50 trucks', '51–200 trucks', '200+ trucks'];
const SERVICES = ['Company drivers (CPM)', 'Lease-purchase drivers', 'Owner-operators', 'Ongoing recruiting partnership', 'Not sure yet'];
const POSITIONS = ['Company drivers (CPM)', 'Lease-purchase drivers', 'Owner-operators', 'OTR drivers', 'Regional drivers', 'Dedicated route drivers', 'Local / home-daily drivers', 'Dry van drivers', 'Reefer drivers', 'Flatbed drivers', 'Tanker & Hazmat drivers', 'SAP-completed drivers'];

const label = (list, key) => (list.find(([k]) => k === key) || [key, key])[1];

module.exports = {
  STATES, EXPERIENCE, SAP_STATUS, JOB_PREF, CONTACT_METHODS, JOB_TYPES,
  ROUTE_TYPES, EQUIPMENT, PAY_UNITS, DRIVERS_NEEDED, FLEET_SIZES, SERVICES, POSITIONS, label,
};
