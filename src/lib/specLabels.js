const SPEC_META = {
  wingspan: { label: 'Wingspan', group: 'Dimensions' },
  overallLength: { label: 'Overall length', group: 'Dimensions' },
  length: { label: 'Length', group: 'Dimensions' },
  height: { label: 'Height', group: 'Dimensions' },
  rotorDiameter: { label: 'Rotor diameter', group: 'Dimensions' },
  bodyLength: { label: 'Body length', group: 'Dimensions' },
  wingArea: { label: 'Wing area', group: 'Dimensions' },
  wingLoad: { label: 'Wing loading', group: 'Dimensions' },
  wingLoading: { label: 'Wing loading', group: 'Dimensions' },
  flyingWeight: { label: 'Flying weight', group: 'Dimensions' },
  flying_weight: { label: 'Flying weight', group: 'Dimensions' },
  weight: { label: 'Weight', group: 'Dimensions' },
  width: { label: 'Width', group: 'Dimensions' },
  weightCapacity: { label: 'Weight capacity', group: 'Dimensions' },
  weight_capacity: { label: 'Weight capacity', group: 'Dimensions' },
  material: { label: 'Material', group: 'Build' },
  skillLevel: { label: 'Skill level', group: 'Build' },
  skill_level: { label: 'Skill level', group: 'Build' },
  assemblyTime: { label: 'Assembly time', group: 'Build' },
  buildTime: { label: 'Build time', group: 'Build' },
  build_time: { label: 'Build time', group: 'Build' },
  motor: { label: 'Motor', group: 'Power' },
  motorSize: { label: 'Motor', group: 'Power' },
  powerSystem: { label: 'Power system', group: 'Power' },
  esc: { label: 'ESC', group: 'Power' },
  propeller: { label: 'Propeller', group: 'Power' },
  propSize: { label: 'Propeller', group: 'Power' },
  edf: { label: 'Ducted fan', group: 'Power' },
  battery: { label: 'Battery', group: 'Power' },
  batteryConnector: { label: 'Battery connector', group: 'Power' },
  recommendedBattery: { label: 'Recommended battery', group: 'Power' },
  requiredBattery: { label: 'Required battery', group: 'Power' },
  batteryCompartment: { label: 'Battery compartment', group: 'Power' },
  batteryAlarm: { label: 'Battery alarm', group: 'Power' },
  chargingTime: { label: 'Charging time', group: 'Power' },
  flightTime: { label: 'Flight time', group: 'Flight' },
  flightDuration: { label: 'Flight time', group: 'Flight' },
  cg: { label: 'Centre of gravity', group: 'Flight' },
  radio: { label: 'Radio', group: 'Control' },
  radioSystem: { label: 'Radio system', group: 'Control' },
  remoteControl: { label: 'Remote control', group: 'Control' },
  controlDistance: { label: 'Control distance', group: 'Control' },
  rcRange: { label: 'Control range', group: 'Control' },
  servos: { label: 'Servos', group: 'Control' },
  gyroscope: { label: 'Gyroscope', group: 'Control' },
  gyro: { label: 'Gyro', group: 'Control' },
  requiredTransmitter: { label: 'Required transmitter', group: 'Control' },
  requiredReceiver: { label: 'Required receiver', group: 'Control' },
  requiredRadio: { label: 'Required radio', group: 'Control' },
  recommendedRadio: { label: 'Recommended radio', group: 'Control' },
  aileron: { label: 'Ailerons', group: 'Control' },
  ailerons: { label: 'Ailerons', group: 'Control' },
  elevator: { label: 'Elevator', group: 'Control' },
  rudder: { label: 'Rudder', group: 'Control' },
  flaps: { label: 'Flaps', group: 'Control' },
  retracts: { label: 'Retracts', group: 'Control' },
  lights: { label: 'Lights', group: 'Control' },
  led: { label: 'LED lighting', group: 'Control' },
  landingGear: { label: 'Landing gear', group: 'Control' },
  rollCapability: { label: 'Roll capability', group: 'Control' },
  hingeType: { label: 'Hinge type', group: 'Control' },
  mainMotor: { label: 'Main motor', group: 'Power' },
  tailMotor: { label: 'Tail motor', group: 'Power' },
  recommendedEnvironment: { label: 'Flying environment', group: 'Flight' },
  requiredCharger: { label: 'Required charger', group: 'Power' },
};

const GROUP_ORDER = ['Dimensions', 'Power', 'Flight', 'Control', 'Build', 'Other'];

function titleCase(key) {
  return key
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function getSpecMeta(key) {
  return SPEC_META[key] ?? { label: titleCase(key), group: 'Other' };
}

export function groupSpecs(specs = {}) {
  const groups = new Map(GROUP_ORDER.map((group) => [group, []]));

  Object.entries(specs ?? {}).forEach(([key, value]) => {
    if (value === null || value === undefined || value === '') return;
    const meta = getSpecMeta(key);
    const group = groups.get(meta.group) ?? groups.get('Other');
    group.push({ key, label: meta.label, value: String(value) });
  });

  return GROUP_ORDER.map((group) => ({ group, items: groups.get(group) })).filter(
    (entry) => entry.items.length > 0,
  );
}

export function keySpecs(specs = {}, limit = 3) {
  return groupSpecs(specs)
    .flatMap((group) => group.items)
    .slice(0, limit);
}
