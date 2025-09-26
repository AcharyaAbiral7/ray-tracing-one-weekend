import { randomInt } from "../random/random";

export class Vec3 {
  constructor(
    public x: number = 0,
    public y: number = 0,
    public z: number = 0
  ) {}

  add(another: Vec3): Vec3 {
    return new Vec3(this.x + another.x, this.y + another.y, this.z + another.z);
  }

  addScalar(scalar: number): Vec3 {
    return new Vec3(this.x + scalar, this.y + scalar, this.z + scalar);
  }

  sub(another: Vec3): Vec3 {
    return new Vec3(this.x - another.x, this.y - another.y, this.z - another.z);
  }

  dot(another: Vec3): number {
    return this.x * another.x + this.y * another.y + this.z * another.z;
  }

  scale(scalar: number): Vec3 {
    return new Vec3(this.x * scalar, this.y * scalar, this.z * scalar);
  }

  div(scalar: number): Vec3 {
    if (scalar === 0) {
      scalar = 0.001;
    }
    return this.scale(1 / scalar);
  }

  cross(another: Vec3): Vec3 {
    return new Vec3(
      this.y * another.z - this.z * another.y,
      -(this.x * another.z - this.z * another.x),
      this.x * another.y - this.y * another.x
    );
  }

  normalize(): Vec3 {
    const length = this.length();
    return this.div(length);
  }

  length(): number {
    return Math.sqrt(this.dot(this));
  }
}
