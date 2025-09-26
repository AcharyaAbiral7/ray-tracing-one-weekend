import { writeFile } from "fs";
import { Matrix } from "../matrix/matrix";

export const writePpm = async (image: Matrix) => {
  let content = `P3\n${image.cols} ${image.rows}\n255\n`;

  for (let i = 0; i < image.rows; i++) {
    for (let j = 0; j < image.cols; j++) {
      let pixel = image.at(j, i);
      content += `${pixel.x} ${pixel.y} ${pixel.z}\n`;
    }
  }

  await writeFile("output.ppm", content, (err) => {
    if (err) {
      throw err;
    }
    console.log("written successfully");
  });
};
