import { Vec3 } from "../vec3/vec3";

export class Ray {
  constructor(public origin: Vec3, public direction: Vec3) {}

  normal: Vec3 = new Vec3();
  front_face: boolean = false;
  point: Vec3 = new Vec3();
  tMin: number = 0;
  tMax: number = Infinity;
  closestT: number = this.tMax;

  at(t: number): Vec3 {
    return this.origin.add(this.direction.scale(t));
  }
}
