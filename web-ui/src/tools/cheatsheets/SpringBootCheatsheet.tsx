import { CheatsheetLayout, CheatsheetItem } from "./CheatsheetLayout";
import { useI18n } from "../../i18n";

export function SpringBootCheatsheet() {
  const { t } = useI18n();
  const items: CheatsheetItem[] = [
    { title: "@SpringBootApplication", description: t("cheatsheetSpringBoot.springBootApplication"), code: "@SpringBootApplication\npublic class Application {\n  public static void main(String[] args) {\n    SpringApplication.run(Application.class, args);\n  }\n}", category: t("cheatsheetSpringBoot.cat.annotations") },
    { title: "@RestController", description: t("cheatsheetSpringBoot.restController"), code: "@RestController\n@RequestMapping(\"/api\")\npublic class UserController { }", category: t("cheatsheetSpringBoot.cat.annotations") },
    { title: "@GetMapping / @PostMapping", description: t("cheatsheetSpringBoot.requestMapping"), code: "@GetMapping(\"/users\")\n@PostMapping(\"/users\")\n@PutMapping(\"/users/{id}\")\n@DeleteMapping(\"/users/{id}\")", category: t("cheatsheetSpringBoot.cat.annotations") },
    { title: "@RequestBody / @PathVariable", description: t("cheatsheetSpringBoot.requestBodyPathVariable"), code: "@PostMapping\npublic User create(@RequestBody User user) { }\n@GetMapping(\"/{id}\")\npublic User get(@PathVariable Long id) { }", category: t("cheatsheetSpringBoot.cat.annotations") },
    { title: "@Service / @Repository", description: t("cheatsheetSpringBoot.serviceRepository"), code: "@Service\npublic class UserService { }\n@Repository\npublic interface UserRepository extends JpaRepository<User, Long> { }", category: t("cheatsheetSpringBoot.cat.annotations") },
    { title: "@Autowired / @Value", description: t("cheatsheetSpringBoot.autowiredValue"), code: "@Autowired\nprivate UserService userService;\n@Value(\"${app.name}\")\nprivate String appName;", category: t("cheatsheetSpringBoot.cat.annotations") },
    { title: "@Configuration / @Bean", description: t("cheatsheetSpringBoot.configurationBean"), code: "@Configuration\npublic class AppConfig {\n  @Bean\n  public RestTemplate restTemplate() {\n    return new RestTemplate();\n  }\n}", category: t("cheatsheetSpringBoot.cat.annotations") },
    { title: "server.port", description: t("cheatsheetSpringBoot.serverPort"), code: "server.port=8080", category: t("cheatsheetSpringBoot.cat.config") },
    { title: "spring.datasource", description: t("cheatsheetSpringBoot.datasource"), code: "spring.datasource.url=jdbc:mysql://localhost:3306/db\nspring.datasource.username=root\nspring.datasource.password=xxx\nspring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver", category: t("cheatsheetSpringBoot.cat.config") },
    { title: "spring.jpa", description: t("cheatsheetSpringBoot.jpa"), code: "spring.jpa.hibernate.ddl-auto=update\nspring.jpa.show-sql=true", category: t("cheatsheetSpringBoot.cat.config") },
    { title: "logging.level", description: t("cheatsheetSpringBoot.loggingLevel"), code: "logging.level.root=INFO\nlogging.level.com.example=DEBUG", category: t("cheatsheetSpringBoot.cat.config") },
    { title: "application.yml", description: t("cheatsheetSpringBoot.applicationYml"), code: "server:\n  port: 8080\nspring:\n  datasource:\n    url: jdbc:mysql://localhost/db", category: t("cheatsheetSpringBoot.cat.config") },
    { title: "spring-boot-starter-web", description: t("cheatsheetSpringBoot.starterWeb"), code: "<dependency>\n  <groupId>org.springframework.boot</groupId>\n  <artifactId>spring-boot-starter-web</artifactId>\n</dependency>", category: t("cheatsheetSpringBoot.cat.starters") },
    { title: "spring-boot-starter-data-jpa", description: t("cheatsheetSpringBoot.starterDataJpa"), code: "<dependency>\n  <groupId>org.springframework.boot</groupId>\n  <artifactId>spring-boot-starter-data-jpa</artifactId>\n</dependency>", category: t("cheatsheetSpringBoot.cat.starters") },
    { title: "spring-boot-starter-redis", description: t("cheatsheetSpringBoot.starterRedis"), code: "<dependency>\n  <groupId>org.springframework.boot</groupId>\n  <artifactId>spring-boot-starter-data-redis</artifactId>\n</dependency>", category: t("cheatsheetSpringBoot.cat.starters") },
  ];
  return <CheatsheetLayout title={t("cheatsheetSpringBoot.title")} items={items} />;
}
