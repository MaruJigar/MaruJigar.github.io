# Rule 6: Code Quality, Git Hygiene & Minimal Diffs

## Scope
Applies to code generation, refactoring, and commit management.

## Quality Standards

1. **Surgical Diffs:**
   - Modify only lines strictly required for the feature or fix.
   - Do not reformat unaffected parts of the file.
2. **Dead Code & Comment Discipline:**
   - Remove dead code only when directly working on that specific component.
   - Do not leave unfinished `console.log` statements or arbitrary test dumps.
3. **Asset Protection:**
   - Never delete images, SVGs, or fonts without confirming zero references in the codebase.
   - Protect `public/photo.png`.
4. **Build Integrity Verification:**
   - When finishing modifications, verify `npm run lint` and verify syntax before concluding.
5. **Git Status Review:**
   - Review untracked and modified files via `git status --short` before concluding any major task.
