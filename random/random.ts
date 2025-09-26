import { Vec3 } from "../vec3/vec3";

export const randomInt = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min) + min);
};

export const randomIntVec = (min: number, max: number) => {
  return new Vec3(
    randomInt(min, max),
    randomInt(min, max),
    randomInt(min, max)
  );
};

export const randomColor = () => {
  return randomIntVec(0, 255);
};
