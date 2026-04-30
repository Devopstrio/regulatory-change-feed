module "regulatory_db" {
  source = "./modules/database"

  db_name = "regulatory_change_metadata"
}

module "feed_queue" {
  source = "./modules/redis"

  cluster_mode = false
}

module "compliance_monitoring" {
  source = "./modules/monitoring"

  retention_days = 730
}

resource "kubernetes_namespace" "compliance_systems" {
  metadata {
    name = "regulatory-intelligence"
    labels = {
      "compliance.ops/managed" = "true"
    }
  }
}

resource "kubernetes_config_map" "feed_configs" {
  metadata {
    name      = "regulatory-feed-configs"
    namespace = kubernetes_namespace.compliance_systems.metadata[0].name
  }

  data = {
    "ingestion-interval" = "3600"
    "auto-classify"      = "true"
    "alert-severity-min" = "MEDIUM"
  }
}
