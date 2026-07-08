import fs from "fs/promises";

const FILE_PATH = "./data/courses.json";

export async function readCourses() {
  const data = await fs.readFile(FILE_PATH, "utf8");
  return JSON.parse(data);
}

export async function writeCourses(courses) {
  await fs.writeFile(FILE_PATH, JSON.stringify(courses, null, 4));
}
