import { CheatsheetLayout, CheatsheetItem } from "./CheatsheetLayout";
import { useI18n } from "../../i18n";

export function SpringCloudCheatsheet() {
  const { t } = useI18n();
  const items: CheatsheetItem[] = [
    { title: "Nacos Dependency", description: t("cheatsheetSpringCloud.nacosDep"), code: "<dependency>\n  <groupId>com.alibaba.cloud</groupId>\n  <artifactId>spring-cloud-starter-alibaba-nacos-discovery</artifactId>\n</dependency>\n<dependency>\n  <artifactId>spring-cloud-starter-alibaba-nacos-config</artifactId>\n</dependency>", category: t("cheatsheetSpringCloud.cat.nacos") },
    { title: "Nacos Config", description: t("cheatsheetSpringCloud.nacosConfig"), code: "spring.cloud.nacos.discovery.server-addr=127.0.0.1:8848\nspring.cloud.nacos.config.server-addr=127.0.0.1:8848", category: t("cheatsheetSpringCloud.cat.nacos") },
    { title: "@EnableDiscoveryClient", description: t("cheatsheetSpringCloud.enableDiscoveryClient"), code: "@SpringBootApplication\n@EnableDiscoveryClient\npublic class Application { }", category: t("cheatsheetSpringCloud.cat.nacos") },
    { title: "OpenFeign Dependency", description: t("cheatsheetSpringCloud.openfeignDep"), code: "<dependency>\n  <groupId>org.springframework.cloud</groupId>\n  <artifactId>spring-cloud-starter-openfeign</artifactId>\n</dependency>", category: t("cheatsheetSpringCloud.cat.feign") },
    { title: "@EnableFeignClients", description: t("cheatsheetSpringCloud.enableFeignClients"), code: "@SpringBootApplication\n@EnableFeignClients\npublic class Application { }", category: t("cheatsheetSpringCloud.cat.feign") },
    { title: "@FeignClient", description: t("cheatsheetSpringCloud.feignClient"), code: "@FeignClient(name = \"user-service\")\npublic interface UserClient {\n  @GetMapping(\"/users/{id}\")\n  User getById(@PathVariable Long id);\n}", category: t("cheatsheetSpringCloud.cat.feign") },
    { title: "Gateway Dependency", description: t("cheatsheetSpringCloud.gatewayDep"), code: "<dependency>\n  <groupId>org.springframework.cloud</groupId>\n  <artifactId>spring-cloud-starter-gateway</artifactId>\n</dependency>", category: t("cheatsheetSpringCloud.cat.gateway") },
    { title: "Gateway Routes", description: t("cheatsheetSpringCloud.gatewayRoutes"), code: "spring.cloud.gateway.routes:\n  - id: user-service\n    uri: lb://user-service\n    predicates:\n      - Path=/api/users/**", category: t("cheatsheetSpringCloud.cat.gateway") },
    { title: "Gateway Filters", description: t("cheatsheetSpringCloud.gatewayFilters"), code: "spring.cloud.gateway.default-filters:\n  - AddRequestHeader=X-Request-Source, Gateway", category: t("cheatsheetSpringCloud.cat.gateway") },
    { title: "Sentinel Dependency", description: t("cheatsheetSpringCloud.sentinelDep"), code: "<dependency>\n  <groupId>com.alibaba.cloud</groupId>\n  <artifactId>spring-cloud-starter-alibaba-sentinel</artifactId>\n</dependency>", category: t("cheatsheetSpringCloud.cat.sentinel") },
    { title: "Sentinel Config", description: t("cheatsheetSpringCloud.sentinelConfig"), code: "spring.cloud.sentinel.transport.dashboard=127.0.0.1:8080", category: t("cheatsheetSpringCloud.cat.sentinel") },
    { title: "@SentinelResource", description: t("cheatsheetSpringCloud.sentinelResource"), code: "@SentinelResource(value = \"getUser\", blockHandler = \"handleBlock\")", category: t("cheatsheetSpringCloud.cat.sentinel") },
  ];
  return <CheatsheetLayout title={t("cheatsheetSpringCloud.title")} items={items} />;
}
