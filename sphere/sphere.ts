import { Ray } from "../ray/ray";
import { Vec3 } from "../vec3/vec3";

export class Sphere {
  constructor(public center: Vec3, public radius: number) {}

  hits(r: Ray): boolean {
    const temp = this.center.sub(r.origin);
    const h = temp.dot(r.direction);
    const a = r.direction.dot(r.direction);
    const c = temp.dot(temp) - this.radius * this.radius;
    const descriminant = h * h - a * c;
    if (descriminant < 0) {
      return false;
    }
    const sqrtD = Math.sqrt(descriminant);
    const t = (-h - sqrtD) / a;
    if (t >= r.tMin && t < r.closestT) {
    }
    return true;
  }
  // return (-h - Math.sqrt(descriminant)) / a;
}
