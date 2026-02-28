import { CheatsheetLayout, CheatsheetItem } from "./CheatsheetLayout";
import { useI18n } from "../../i18n";

export function NginxCheatsheet() {
  const { t } = useI18n();
  const items: CheatsheetItem[] = [
    { title: "listen", description: t("cheatsheetNginx.listen"), code: "listen 80;\nlisten 443 ssl;", category: t("cheatsheetNginx.cat.basic") },
    { title: "server_name", description: t("cheatsheetNginx.serverName"), code: "server_name example.com www.example.com;", category: t("cheatsheetNginx.cat.basic") },
    { title: "root / index", description: t("cheatsheetNginx.rootIndex"), code: "root /var/www/html;\nindex index.html index.htm;", category: t("cheatsheetNginx.cat.basic") },
    { title: "location", description: t("cheatsheetNginx.location"), code: "location / {\n  try_files $uri $uri/ /index.html;\n}", category: t("cheatsheetNginx.cat.basic") },
    { title: "location regex", description: t("cheatsheetNginx.locationRegex"), code: "location ~ \\.php$ {\n  fastcgi_pass 127.0.0.1:9000;\n}", category: t("cheatsheetNginx.cat.basic") },
    { title: "proxy_pass", description: t("cheatsheetNginx.proxyPass"), code: "location /api/ {\n  proxy_pass http://127.0.0.1:8080/;\n  proxy_set_header Host $host;\n  proxy_set_header X-Real-IP $remote_addr;\n}", category: t("cheatsheetNginx.cat.proxy") },
    { title: "proxy_redirect", description: t("cheatsheetNginx.proxyRedirect"), code: "proxy_redirect off;\nproxy_redirect http:// $scheme://;", category: t("cheatsheetNginx.cat.proxy") },
    { title: "proxy_connect_timeout", description: t("cheatsheetNginx.proxyConnectTimeout"), code: "proxy_connect_timeout 60s;\nproxy_read_timeout 60s;", category: t("cheatsheetNginx.cat.proxy") },
    { title: "upstream", description: t("cheatsheetNginx.upstream"), code: "upstream backend {\n  server 192.168.1.1:8080;\n  server 192.168.1.2:8080;\n  server 192.168.1.3:8080 backup;\n}", category: t("cheatsheetNginx.cat.loadBalance") },
    { title: "upstream strategy", description: t("cheatsheetNginx.upstreamStrategy"), code: "upstream backend {\n  ip_hash;\n  server 1.1.1.1 weight=3;\n  server 2.2.2.2 weight=1;\n}", category: t("cheatsheetNginx.cat.loadBalance") },
    { title: "SSL Certificate", description: t("cheatsheetNginx.sslCert"), code: "ssl_certificate /path/to/cert.pem;\nssl_certificate_key /path/to/key.pem;\nssl_protocols TLSv1.2 TLSv1.3;", category: t("cheatsheetNginx.cat.https") },
    { title: "HTTP → HTTPS", description: t("cheatsheetNginx.httpToHttps"), code: "return 301 https://$server_name$request_uri;", category: t("cheatsheetNginx.cat.https") },
    { title: "proxy_cache", description: t("cheatsheetNginx.proxyCache"), code: "proxy_cache_path /var/cache/nginx levels=1:2 keys_zone=my_cache:10m;\nproxy_cache my_cache;\nproxy_cache_valid 200 1h;", category: t("cheatsheetNginx.cat.cache") },
    { title: "gzip", description: t("cheatsheetNginx.gzip"), code: "gzip on;\ngzip_types text/plain application/json;", category: t("cheatsheetNginx.cat.cache") },
  ];
  return <CheatsheetLayout title={t("cheatsheetNginx.title")} items={items} />;
}
