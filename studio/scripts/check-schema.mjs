import { createSchema } from "sanity";
import { newsArticle } from "../schemaTypes/newsArticle.js";

// Compile the actual Studio schema without needing a connected Sanity account.
const schema = createSchema({ name: "robofounders", types: [newsArticle] });
const problems = schema._validation || [];
if (problems.some((group) => group.problems.some((problem) => problem.severity === "error"))) {
  console.error(JSON.stringify(problems, null, 2));
  process.exitCode = 1;
} else {
  console.log("News schema compiled successfully.");
}
