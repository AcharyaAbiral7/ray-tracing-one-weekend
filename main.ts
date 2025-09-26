import { Matrix } from "./matrix/matrix";
import { Ray } from "./ray/ray";
import { Vec3 } from "./vec3/vec3";
import { writePpm } from "./write-ppm/write-ppm";

const IMAGE_WIDTH = 780;
const ASPECT_RATIO = 16 / 9;
const IMAGE_HEIGHT =
  IMAGE_WIDTH / ASPECT_RATIO > 1 ? Math.floor(IMAGE_WIDTH / ASPECT_RATIO) : 1;

const VIEW_PORT_HEIGHT = 2;
const VIEW_PORT_WIDTH = VIEW_PORT_HEIGHT * (IMAGE_WIDTH / IMAGE_HEIGHT);

const viewport_u = new Vec3(VIEW_PORT_WIDTH, 0, 0);
const viewport_v = new Vec3(0, -VIEW_PORT_HEIGHT, 0);

const del_u = viewport_u.div(IMAGE_WIDTH);
const del_v = viewport_v.div(IMAGE_HEIGHT);

const CAMERA_CENTER = new Vec3(0, 0, 0);
const FOCAL_LENGTH = 1;

const viewport_center = new Vec3(0, 0, -FOCAL_LENGTH).sub(CAMERA_CENTER);

const viewport_upper_left = viewport_center
  .sub(viewport_u.div(2))
  .sub(viewport_v.div(2));
const p_00 = viewport_upper_left.add(del_u.scale(0.5)).add(del_v.scale(0.5));

const image = new Matrix(IMAGE_HEIGHT, IMAGE_WIDTH);

const SPHERE_CENTER = new Vec3(0, 0, -1);
const SPHERE_RADIUS = 0.5;

const BLUE_COLOR = new Vec3(0.5, 0.7, 1).scale(255);
const WHITE_COLOR = new Vec3(1, 1, 1).scale(255);
const RED_COLOR = new Vec3(1, 0, 0).scale(255);

export const hitSphere = (r: Ray): number => {
  const a = r.direction.dot(r.direction);
  const temp = SPHERE_CENTER.sub(r.origin);
  const h = temp.dot(r.direction);
  const c = temp.dot(temp) - SPHERE_RADIUS * SPHERE_RADIUS;
  const descriminant = h * h - a * c;
  if (descriminant >= 0) {
    return (-h - Math.sqrt(descriminant)) / a;
  } else {
    return -1;
  }
};

export const rayColor = (r: Ray): Vec3 => {
  const t = hitSphere(r);
  if (t >= 0) {
    const hitPoint = r.at(t);
    const normal = hitPoint.sub(SPHERE_CENTER);
    return normal.normalize().addScalar(1).scale(0.5).scale(255);
  }
  const unitDirection = r.direction.normalize();
  const alpha = 0.5 * (unitDirection.y + 1);
  return BLUE_COLOR.scale(alpha).add(WHITE_COLOR.scale(1 - alpha));
};

for (let i = 0; i < IMAGE_HEIGHT; i++) {
  for (let j = 0; j < IMAGE_WIDTH; j++) {
    const pixelCenter = p_00.add(del_v.scale(i)).add(del_u.scale(j));
    const rayDirection = pixelCenter.sub(CAMERA_CENTER);
    const ray = new Ray(CAMERA_CENTER, rayDirection);
    image.set(j, i, rayColor(ray));
  }
}

writePpm(image);
