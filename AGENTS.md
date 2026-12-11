# AGENTS.md: rules for AI in this project

## How we work
- Read spec.md, plan.md and tasks.md before any work.
- Do not write app code until these three files are filled in.
- Do one task at a time. Stop after each task so I can check it.
- If a rule is missing or unclear, ask me. Do not guess.
- When a rule changes, update spec.md, plan.md and tasks.md before the code.

## Tech rules
- Use only HTML, CSS and JavaScript. Do not install anything. No build step.
- index.html: the page. Create ui.js for the buttons and for saving data with localStorage.
- logic.js: the rules only. It must not touch the page or localStorage.
- Load the files with normal script tags, not type="module".
- Do not change test-tool.js, tests.html or the given tests T1 to T8 in tests.js.


## Function names in logic.js (the tests use these names)
- `createKhata(savedData)` returns an object with the functions below. `savedData` is optional.
- `addCustomer({ name, phone, limit })`
- `addUdhaar(phone, amount, date)` (date looks like "2026-12-09")
- `addPayment(phone, amount, date)`
- `getBalance(phone)` returns a number
- `removeCustomer(phone)` removes a customer only when their balance is exactly 0
- `getData()` returns the data to save
- The three "add" functions and `removeCustomer` return `{ ok: true }` or `{ ok: false, error: "clear message" }`

## My rules (add 3 to 5 of your own)

- Before editing, read the file and only change what the current task requires; no unrelated refactors/renames.
- For every task involving changes, create a dedicated Git branch; follow "Git Branching Rules".
- After completing a task, explain which files changed, what changed, and why. Include any tests performed.
- Test the affected functionality before declaring a task complete. Never claim a test passed unless you actually ran it.
- If implementation conflicts with the spec, plan, tasks, or existing tests, stop and explain the conflict. Do not silently choose one.


## Git Branching Rules
- One branch per task: Create a dedicated branch for every independently tracked task. 7 tasks = 7 branches.
- Naming: Use descriptive names (e.g., task-1-user-auth).
- Task isolation: Keep each task's commits and changes on its own branch. Never combine independent tasks.
- Sync before branching: Fetch the latest remote changes and rebase the base branch against its upstream before creating a new branch.
- Dependent tasks: Branch from the relevant in-progress task branch when dependencies require its unfinished changes (stacked branching).
- Independent tasks: Branch directly from the latest updated base branch. Never stack independent tasks.
- Stacked branch management: When a parent task branch changes, rebase dependent branches onto the updated parent. Preserve the dependency chain and avoid introducing unrelated changes.
- No reuse: Never reuse an existing task branch for a different task.
- No consolidation: Never merge, squash, or combine task branches unless explicitly instructed.
- Task mapping: Maintain a clear task-to-branch mapping.
- Final verification: Ensure every task has its own branch and unrelated tasks remain isolated.
- The number of task branches must equal the number of independently tracked tasks. Never put multiple independent tasks on a single branch.

