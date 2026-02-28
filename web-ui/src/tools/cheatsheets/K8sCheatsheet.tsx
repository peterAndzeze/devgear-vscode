import { CheatsheetLayout, CheatsheetItem } from "./CheatsheetLayout";
import { useI18n } from "../../i18n";

export function K8sCheatsheet() {
  const { t } = useI18n();
  const items: CheatsheetItem[] = [
    { title: "kubectl get", description: t("cheatsheetK8s.get"), code: "kubectl get pods\nkubectl get pods -n default\nkubectl get all", category: t("cheatsheetK8s.cat.basic") },
    { title: "kubectl describe", description: t("cheatsheetK8s.describe"), code: "kubectl describe pod <name>", category: t("cheatsheetK8s.cat.basic") },
    { title: "kubectl apply", description: t("cheatsheetK8s.apply"), code: "kubectl apply -f deployment.yaml", category: t("cheatsheetK8s.cat.basic") },
    { title: "kubectl delete", description: t("cheatsheetK8s.delete"), code: "kubectl delete pod <name>\nkubectl delete -f deployment.yaml", category: t("cheatsheetK8s.cat.basic") },
    { title: "kubectl logs", description: t("cheatsheetK8s.logs"), code: "kubectl logs <pod>\nkubectl logs -f <pod>", category: t("cheatsheetK8s.cat.basic") },
    { title: "kubectl exec", description: t("cheatsheetK8s.exec"), code: "kubectl exec -it <pod> -- /bin/sh", category: t("cheatsheetK8s.cat.basic") },
    { title: "kubectl run", description: t("cheatsheetK8s.run"), code: "kubectl run nginx --image=nginx", category: t("cheatsheetK8s.cat.pod") },
    { title: "kubectl get pods", description: t("cheatsheetK8s.getPods"), code: "kubectl get pods -o wide", category: t("cheatsheetK8s.cat.pod") },
    { title: "kubectl port-forward", description: t("cheatsheetK8s.portForward"), code: "kubectl port-forward pod/nginx 8080:80", category: t("cheatsheetK8s.cat.pod") },
    { title: "kubectl rollout", description: t("cheatsheetK8s.rollout"), code: "kubectl rollout status deployment/myapp\nkubectl rollout undo deployment/myapp", category: t("cheatsheetK8s.cat.deployment") },
    { title: "kubectl scale", description: t("cheatsheetK8s.scale"), code: "kubectl scale deployment myapp --replicas=5", category: t("cheatsheetK8s.cat.deployment") },
    { title: "Deployment YAML", description: t("cheatsheetK8s.deploymentYaml"), code: "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: myapp\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: myapp\n  template:\n    spec:\n      containers:\n      - name: myapp\n        image: myapp:latest", category: t("cheatsheetK8s.cat.deployment") },
    { title: "kubectl get svc", description: t("cheatsheetK8s.getSvc"), code: "kubectl get svc", category: t("cheatsheetK8s.cat.service") },
    { title: "Service ClusterIP", description: t("cheatsheetK8s.serviceClusterIP"), code: "apiVersion: v1\nkind: Service\nmetadata:\n  name: myapp-svc\nspec:\n  selector:\n    app: myapp\n  ports:\n  - port: 80\n    targetPort: 8080", category: t("cheatsheetK8s.cat.service") },
    { title: "Service NodePort", description: t("cheatsheetK8s.serviceNodePort"), code: "spec:\n  type: NodePort\n  ports:\n  - port: 80\n    nodePort: 30080", category: t("cheatsheetK8s.cat.service") },
    { title: "kubectl create configmap", description: t("cheatsheetK8s.createConfigmap"), code: "kubectl create configmap myconfig --from-literal=key=value", category: t("cheatsheetK8s.cat.configmap") },
    { title: "ConfigMap Mount", description: t("cheatsheetK8s.configmapMount"), code: "volumes:\n- name: config\n  configMap:\n    name: myconfig\nvolumeMounts:\n- name: config\n  mountPath: /etc/config", category: t("cheatsheetK8s.cat.configmap") },
    { title: "kubectl get configmap", description: t("cheatsheetK8s.getConfigmap"), code: "kubectl get configmap\nkubectl describe configmap myconfig", category: t("cheatsheetK8s.cat.configmap") },
  ];
  return <CheatsheetLayout title={t("cheatsheetK8s.title")} items={items} />;
}
