import { z } from "zod";
import { studentPackages } from "@/config/pricing";
import {
  publication,
  selectPublished,
  sourcesIn,
  text,
  type Source,
} from "./publications";

const template = publication.extend({
  preview: z.url({ protocol: /^https$/ }),
  packageIds: z.array(z.enum(studentPackages.map((item) => item.id))).min(1),
  learningGoals: z.array(text).min(1),
  stack: z.array(text).min(1),
});

export function selectStudentTemplates(sources: Source[], cutoff?: number) {
  return selectPublished(sources, template, cutoff).map(
    ({ metadata }) => metadata,
  );
}

export function publishedStudentTemplates() {
  return selectStudentTemplates(sourcesIn("content/student-pack"));
}
