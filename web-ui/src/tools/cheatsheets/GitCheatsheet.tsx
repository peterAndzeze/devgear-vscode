import { CheatsheetLayout, CheatsheetItem } from "./CheatsheetLayout";
import { useI18n } from "../../i18n";

export function GitCheatsheet() {
  const { t } = useI18n();
  const items: CheatsheetItem[] = [
    { title: "git init", description: t("cheatsheetGit.init"), code: "git init", category: t("cheatsheetGit.cat.basic") },
    { title: "git clone", description: t("cheatsheetGit.clone"), code: "git clone <url> [dir]", category: t("cheatsheetGit.cat.basic") },
    { title: "git add", description: t("cheatsheetGit.add"), code: "git add <file>\ngit add .", category: t("cheatsheetGit.cat.basic") },
    { title: "git commit", description: t("cheatsheetGit.commit"), code: "git commit -m \"message\"", category: t("cheatsheetGit.cat.basic") },
    { title: "git status", description: t("cheatsheetGit.status"), code: "git status", category: t("cheatsheetGit.cat.basic") },
    { title: "git push", description: t("cheatsheetGit.push"), code: "git push origin <branch>", category: t("cheatsheetGit.cat.basic") },
    { title: "git pull", description: t("cheatsheetGit.pull"), code: "git pull origin <branch>", category: t("cheatsheetGit.cat.basic") },
    { title: "git fetch", description: t("cheatsheetGit.fetch"), code: "git fetch origin", category: t("cheatsheetGit.cat.basic") },
    { title: "git branch", description: t("cheatsheetGit.branch"), code: "git branch\ngit branch <name>", category: t("cheatsheetGit.cat.branches") },
    { title: "git checkout", description: t("cheatsheetGit.checkout"), code: "git checkout <branch>\ngit checkout -b <new-branch>", category: t("cheatsheetGit.cat.branches") },
    { title: "git switch", description: t("cheatsheetGit.switch"), code: "git switch <branch>\ngit switch -c <new-branch>", category: t("cheatsheetGit.cat.branches") },
    { title: "git merge", description: t("cheatsheetGit.merge"), code: "git merge <branch>", category: t("cheatsheetGit.cat.branches") },
    { title: "git rebase", description: t("cheatsheetGit.rebase"), code: "git rebase <branch>", category: t("cheatsheetGit.cat.branches") },
    { title: "git branch -d", description: t("cheatsheetGit.branchDelete"), code: "git branch -d <branch>", category: t("cheatsheetGit.cat.branches") },
    { title: "git remote", description: t("cheatsheetGit.remote"), code: "git remote -v\ngit remote add origin <url>", category: t("cheatsheetGit.cat.remote") },
    { title: "git push -u", description: t("cheatsheetGit.pushUpstream"), code: "git push -u origin <branch>", category: t("cheatsheetGit.cat.remote") },
    { title: "git pull --rebase", description: t("cheatsheetGit.pullRebase"), code: "git pull --rebase origin <branch>", category: t("cheatsheetGit.cat.remote") },
    { title: "git reset", description: t("cheatsheetGit.reset"), code: "git reset --soft HEAD~1\ngit reset --hard HEAD~1", category: t("cheatsheetGit.cat.undo") },
    { title: "git revert", description: t("cheatsheetGit.revert"), code: "git revert <commit>", category: t("cheatsheetGit.cat.undo") },
    { title: "git restore", description: t("cheatsheetGit.restore"), code: "git restore <file>\ngit restore --staged <file>", category: t("cheatsheetGit.cat.undo") },
    { title: "git cherry-pick", description: t("cheatsheetGit.cherryPick"), code: "git cherry-pick <commit>", category: t("cheatsheetGit.cat.undo") },
    { title: "git stash", description: t("cheatsheetGit.stashSave"), code: "git stash\ngit stash save \"message\"", category: t("cheatsheetGit.cat.stash") },
    { title: "git stash list", description: t("cheatsheetGit.stashList"), code: "git stash list", category: t("cheatsheetGit.cat.stash") },
    { title: "git stash pop", description: t("cheatsheetGit.stashPop"), code: "git stash pop", category: t("cheatsheetGit.cat.stash") },
    { title: "git stash apply", description: t("cheatsheetGit.stashApply"), code: "git stash apply stash@{0}", category: t("cheatsheetGit.cat.stash") },
    { title: "git stash drop", description: t("cheatsheetGit.stashDrop"), code: "git stash drop stash@{0}", category: t("cheatsheetGit.cat.stash") },
    { title: "git log", description: t("cheatsheetGit.log"), code: "git log\ngit log --oneline -10", category: t("cheatsheetGit.cat.history") },
    { title: "git diff", description: t("cheatsheetGit.diff"), code: "git diff\ngit diff --staged", category: t("cheatsheetGit.cat.history") },
    { title: "git show", description: t("cheatsheetGit.show"), code: "git show <commit>", category: t("cheatsheetGit.cat.history") },
  ];
  return <CheatsheetLayout title={t("cheatsheetGit.title")} items={items} />;
}
