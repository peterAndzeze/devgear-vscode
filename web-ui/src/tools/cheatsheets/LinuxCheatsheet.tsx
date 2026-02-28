import { CheatsheetLayout, CheatsheetItem } from "./CheatsheetLayout";
import { useI18n } from "../../i18n";

export function LinuxCheatsheet() {
  const { t } = useI18n();
  const items: CheatsheetItem[] = [
    { title: "ls", description: t("cheatsheetLinux.ls"), code: "ls -la", category: t("cheatsheetLinux.cat.fileOps") },
    { title: "cd", description: t("cheatsheetLinux.cd"), code: "cd /path/to/dir\ncd ~", category: t("cheatsheetLinux.cat.fileOps") },
    { title: "cp", description: t("cheatsheetLinux.cp"), code: "cp file1 file2\ncp -r dir1 dir2", category: t("cheatsheetLinux.cat.fileOps") },
    { title: "mv", description: t("cheatsheetLinux.mv"), code: "mv file1 file2\nmv dir1 dir2", category: t("cheatsheetLinux.cat.fileOps") },
    { title: "rm", description: t("cheatsheetLinux.rm"), code: "rm file\nrm -rf dir", category: t("cheatsheetLinux.cat.fileOps") },
    { title: "cat", description: t("cheatsheetLinux.catCmd"), code: "cat file\ncat file1 file2", category: t("cheatsheetLinux.cat.fileOps") },
    { title: "head / tail", description: t("cheatsheetLinux.headTail"), code: "head -n 10 file\ntail -f file", category: t("cheatsheetLinux.cat.fileOps") },
    { title: "less", description: t("cheatsheetLinux.less"), code: "less file", category: t("cheatsheetLinux.cat.fileOps") },
    { title: "find", description: t("cheatsheetLinux.find"), code: "find . -name \"*.txt\"\nfind . -type f -mtime -7", category: t("cheatsheetLinux.cat.fileOps") },
    { title: "mkdir", description: t("cheatsheetLinux.mkdir"), code: "mkdir dir\nmkdir -p a/b/c", category: t("cheatsheetLinux.cat.dirOps") },
    { title: "pwd", description: t("cheatsheetLinux.pwd"), code: "pwd", category: t("cheatsheetLinux.cat.dirOps") },
    { title: "tree", description: t("cheatsheetLinux.tree"), code: "tree -L 2", category: t("cheatsheetLinux.cat.dirOps") },
    { title: "chmod", description: t("cheatsheetLinux.chmod"), code: "chmod 755 file\nchmod +x script.sh", category: t("cheatsheetLinux.cat.permissions") },
    { title: "chown", description: t("cheatsheetLinux.chown"), code: "chown user:group file", category: t("cheatsheetLinux.cat.permissions") },
    { title: "chgrp", description: t("cheatsheetLinux.chgrp"), code: "chgrp group file", category: t("cheatsheetLinux.cat.permissions") },
    { title: "ps", description: t("cheatsheetLinux.ps"), code: "ps aux\nps -ef", category: t("cheatsheetLinux.cat.process") },
    { title: "top", description: t("cheatsheetLinux.top"), code: "top", category: t("cheatsheetLinux.cat.process") },
    { title: "kill", description: t("cheatsheetLinux.kill"), code: "kill <pid>\nkill -9 <pid>", category: t("cheatsheetLinux.cat.process") },
    { title: "nohup", description: t("cheatsheetLinux.nohup"), code: "nohup command &", category: t("cheatsheetLinux.cat.process") },
    { title: "curl", description: t("cheatsheetLinux.curl"), code: "curl -X GET https://api.example.com", category: t("cheatsheetLinux.cat.network") },
    { title: "wget", description: t("cheatsheetLinux.wget"), code: "wget https://example.com/file.zip", category: t("cheatsheetLinux.cat.network") },
    { title: "netstat", description: t("cheatsheetLinux.netstat"), code: "netstat -tulnp", category: t("cheatsheetLinux.cat.network") },
    { title: "ss", description: t("cheatsheetLinux.ss"), code: "ss -tulnp", category: t("cheatsheetLinux.cat.network") },
    { title: "ping", description: t("cheatsheetLinux.ping"), code: "ping -c 4 host", category: t("cheatsheetLinux.cat.network") },
    { title: "df", description: t("cheatsheetLinux.df"), code: "df -h", category: t("cheatsheetLinux.cat.system") },
    { title: "du", description: t("cheatsheetLinux.du"), code: "du -sh dir\ndu -h --max-depth=1", category: t("cheatsheetLinux.cat.system") },
    { title: "free", description: t("cheatsheetLinux.free"), code: "free -h", category: t("cheatsheetLinux.cat.system") },
    { title: "uname", description: t("cheatsheetLinux.uname"), code: "uname -a", category: t("cheatsheetLinux.cat.system") },
    { title: "grep", description: t("cheatsheetLinux.grep"), code: "grep \"pattern\" file\ngrep -r \"pattern\" dir", category: t("cheatsheetLinux.cat.text") },
    { title: "sed", description: t("cheatsheetLinux.sed"), code: "sed 's/old/new/g' file", category: t("cheatsheetLinux.cat.text") },
    { title: "awk", description: t("cheatsheetLinux.awk"), code: "awk '{print $1}' file", category: t("cheatsheetLinux.cat.text") },
    { title: "tar", description: t("cheatsheetLinux.tar"), code: "tar -czvf archive.tar.gz dir\ntar -xzvf archive.tar.gz", category: t("cheatsheetLinux.cat.archive") },
  ];
  return <CheatsheetLayout title={t("cheatsheetLinux.title")} items={items} />;
}
