import { CheatsheetLayout, CheatsheetItem } from "./CheatsheetLayout";
import { useI18n } from "../../i18n";

export function DockerCheatsheet() {
  const { t } = useI18n();
  const items: CheatsheetItem[] = [
    { title: "docker images", description: t("cheatsheetDocker.images"), code: "docker images", category: t("cheatsheetDocker.cat.images") },
    { title: "docker pull", description: t("cheatsheetDocker.pull"), code: "docker pull <image>:<tag>", category: t("cheatsheetDocker.cat.images") },
    { title: "docker push", description: t("cheatsheetDocker.push"), code: "docker push <image>:<tag>", category: t("cheatsheetDocker.cat.images") },
    { title: "docker build", description: t("cheatsheetDocker.build"), code: "docker build -t <name>:<tag> .", category: t("cheatsheetDocker.cat.images") },
    { title: "docker rmi", description: t("cheatsheetDocker.rmi"), code: "docker rmi <image>", category: t("cheatsheetDocker.cat.images") },
    { title: "docker tag", description: t("cheatsheetDocker.tag"), code: "docker tag <source> <target>", category: t("cheatsheetDocker.cat.images") },
    { title: "docker run", description: t("cheatsheetDocker.run"), code: "docker run -d -p 8080:80 --name myapp nginx", category: t("cheatsheetDocker.cat.containers") },
    { title: "docker ps", description: t("cheatsheetDocker.ps"), code: "docker ps\ndocker ps -a", category: t("cheatsheetDocker.cat.containers") },
    { title: "docker stop", description: t("cheatsheetDocker.stop"), code: "docker stop <container>", category: t("cheatsheetDocker.cat.containers") },
    { title: "docker start", description: t("cheatsheetDocker.start"), code: "docker start <container>", category: t("cheatsheetDocker.cat.containers") },
    { title: "docker rm", description: t("cheatsheetDocker.rm"), code: "docker rm <container>\ndocker rm -f <container>", category: t("cheatsheetDocker.cat.containers") },
    { title: "docker exec", description: t("cheatsheetDocker.exec"), code: "docker exec -it <container> /bin/sh", category: t("cheatsheetDocker.cat.containers") },
    { title: "docker logs", description: t("cheatsheetDocker.logs"), code: "docker logs -f <container>", category: t("cheatsheetDocker.cat.containers") },
    { title: "docker inspect", description: t("cheatsheetDocker.inspect"), code: "docker inspect <container>", category: t("cheatsheetDocker.cat.containers") },
    { title: "docker network ls", description: t("cheatsheetDocker.networkLs"), code: "docker network ls", category: t("cheatsheetDocker.cat.network") },
    { title: "docker network create", description: t("cheatsheetDocker.networkCreate"), code: "docker network create mynet", category: t("cheatsheetDocker.cat.network") },
    { title: "docker network connect", description: t("cheatsheetDocker.networkConnect"), code: "docker network connect mynet <container>", category: t("cheatsheetDocker.cat.network") },
    { title: "docker volume ls", description: t("cheatsheetDocker.volumeLs"), code: "docker volume ls", category: t("cheatsheetDocker.cat.volume") },
    { title: "docker volume create", description: t("cheatsheetDocker.volumeCreate"), code: "docker volume create myvol", category: t("cheatsheetDocker.cat.volume") },
    { title: "docker run -v", description: t("cheatsheetDocker.runVolume"), code: "docker run -v myvol:/data nginx", category: t("cheatsheetDocker.cat.volume") },
    { title: "docker-compose up", description: t("cheatsheetDocker.composeUp"), code: "docker-compose up -d", category: t("cheatsheetDocker.cat.compose") },
    { title: "docker-compose down", description: t("cheatsheetDocker.composeDown"), code: "docker-compose down", category: t("cheatsheetDocker.cat.compose") },
    { title: "docker-compose ps", description: t("cheatsheetDocker.composePs"), code: "docker-compose ps", category: t("cheatsheetDocker.cat.compose") },
    { title: "docker-compose logs", description: t("cheatsheetDocker.composeLogs"), code: "docker-compose logs -f", category: t("cheatsheetDocker.cat.compose") },
  ];
  return <CheatsheetLayout title={t("cheatsheetDocker.title")} items={items} />;
}
