import { test } from "node:test";
import { assertRejects, assertSolves } from "./compiler-explorer-fixture.js";

test("shift three elements right by seven", () => {
  const problem = "rotate-array";
  const label = "shift three elements right by seven";

  const subtractOneTurn = (nums, k) => {
    const shift = k >= nums.length ? k - nums.length : k;
    if (shift === 0) return nums;
    return nums.slice(-shift).concat(nums.slice(0, -shift));
  };
  const rotate = (nums, k) => {
    const start = nums.length - (k % nums.length);
    return nums.slice(start).concat(nums.slice(0, start));
  };

  assertRejects(
    problem,
    label,
    subtractOneTurn,
    "The judge must reject a rotation that subtracts only one full turn",
  );
  assertSolves(
    problem,
    rotate,
    (caseLabel) => `"${caseLabel}" must expect the rotated array`,
  );
});
