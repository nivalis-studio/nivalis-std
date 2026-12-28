/** Equatorial radius of the Earth (WGS 84). */
export const EARTH_RADIUS_IN_METERS = 6_378_137;

/** Converts degrees to radians. */
export const deg2rad = (degrees: number): number => (degrees * Math.PI) / 180;

/** Haversine of an angle in radians, used to compute great-circle distances. */
export const haversin = (radians: number): number =>
  (1 - Math.cos(radians)) / 2;
