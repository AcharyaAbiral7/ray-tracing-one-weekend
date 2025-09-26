import { Vec3 } from "../vec3/vec3";

export class Matrix {
  private matrix: Vec3[];

  constructor(public rows: number, public cols: number) {
    this.matrix = Array.from({ length: rows * cols }, () => new Vec3());
  }

  at(x: number, y: number): Vec3 {
    return this.matrix[y * this.cols + x];
  }

  set(x: number, y: number, value: Vec3): void {
    this.matrix[y * this.cols + x].x = Math.floor(value.x);
    this.matrix[y * this.cols + x].y = Math.floor(value.y);
    this.matrix[y * this.cols + x].z = Math.floor(value.z);
  }

  log() {
    for (let i = 0; i < this.rows; i++) {
      for (let j = 0; j < this.cols; j++) {
        let pixel = this.at(j, i);
        console.log(`[ ${pixel.x} ${pixel.y} ${pixel.z}] `);
      }
      console.log("------------------");
    }
  }
}
