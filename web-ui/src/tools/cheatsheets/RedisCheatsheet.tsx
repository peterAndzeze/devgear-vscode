import { CheatsheetLayout, CheatsheetItem } from "./CheatsheetLayout";
import { useI18n } from "../../i18n";

export function RedisCheatsheet() {
  const { t } = useI18n();
  const items: CheatsheetItem[] = [
    { title: "SET", description: t("cheatsheetRedis.set"), code: "SET key value\nSET key value EX 60", category: t("cheatsheetRedis.cat.string") },
    { title: "GET", description: t("cheatsheetRedis.get"), code: "GET key", category: t("cheatsheetRedis.cat.string") },
    { title: "MSET / MGET", description: t("cheatsheetRedis.msetMget"), code: "MSET k1 v1 k2 v2\nMGET k1 k2 k3", category: t("cheatsheetRedis.cat.string") },
    { title: "INCR / DECR", description: t("cheatsheetRedis.incrDecr"), code: "INCR key\nDECR key", category: t("cheatsheetRedis.cat.string") },
    { title: "EXPIRE", description: t("cheatsheetRedis.expire"), code: "EXPIRE key 60", category: t("cheatsheetRedis.cat.string") },
    { title: "TTL", description: t("cheatsheetRedis.ttl"), code: "TTL key", category: t("cheatsheetRedis.cat.string") },
    { title: "HSET", description: t("cheatsheetRedis.hset"), code: "HSET user name Tom\nHSET user age 25", category: t("cheatsheetRedis.cat.hash") },
    { title: "HGET", description: t("cheatsheetRedis.hget"), code: "HGET user name", category: t("cheatsheetRedis.cat.hash") },
    { title: "HGETALL", description: t("cheatsheetRedis.hgetall"), code: "HGETALL user", category: t("cheatsheetRedis.cat.hash") },
    { title: "HDEL", description: t("cheatsheetRedis.hdel"), code: "HDEL user age", category: t("cheatsheetRedis.cat.hash") },
    { title: "LPUSH / RPUSH", description: t("cheatsheetRedis.lpushRpush"), code: "LPUSH list value\nRPUSH list value", category: t("cheatsheetRedis.cat.list") },
    { title: "LPOP / RPOP", description: t("cheatsheetRedis.lpopRpop"), code: "LPOP list\nRPOP list", category: t("cheatsheetRedis.cat.list") },
    { title: "LRANGE", description: t("cheatsheetRedis.lrange"), code: "LRANGE list 0 -1", category: t("cheatsheetRedis.cat.list") },
    { title: "LLEN", description: t("cheatsheetRedis.llen"), code: "LLEN list", category: t("cheatsheetRedis.cat.list") },
    { title: "SADD", description: t("cheatsheetRedis.sadd"), code: "SADD set member1 member2", category: t("cheatsheetRedis.cat.set") },
    { title: "SMEMBERS", description: t("cheatsheetRedis.smembers"), code: "SMEMBERS set", category: t("cheatsheetRedis.cat.set") },
    { title: "SISMEMBER", description: t("cheatsheetRedis.sismember"), code: "SISMEMBER set member", category: t("cheatsheetRedis.cat.set") },
    { title: "ZADD", description: t("cheatsheetRedis.zadd"), code: "ZADD zset 1 member1 2 member2", category: t("cheatsheetRedis.cat.zset") },
    { title: "ZRANGE", description: t("cheatsheetRedis.zrange"), code: "ZRANGE zset 0 -1 WITHSCORES", category: t("cheatsheetRedis.cat.zset") },
    { title: "ZRANK", description: t("cheatsheetRedis.zrank"), code: "ZRANK zset member", category: t("cheatsheetRedis.cat.zset") },
    { title: "DEL", description: t("cheatsheetRedis.del"), code: "DEL key\nDEL key1 key2", category: t("cheatsheetRedis.cat.keys") },
    { title: "KEYS", description: t("cheatsheetRedis.keys"), code: "KEYS user:*", category: t("cheatsheetRedis.cat.keys") },
    { title: "EXISTS", description: t("cheatsheetRedis.exists"), code: "EXISTS key", category: t("cheatsheetRedis.cat.keys") },
    { title: "TYPE", description: t("cheatsheetRedis.type"), code: "TYPE key", category: t("cheatsheetRedis.cat.keys") },
  ];
  return <CheatsheetLayout title={t("cheatsheetRedis.title")} items={items} />;
}
