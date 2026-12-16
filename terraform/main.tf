terraform {
  required_version = ">= 1.11"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

provider "aws" {
  region = "us-east-1"
}

variable "db_master_password" {
  type      = string
  sensitive = true
}

resource "aws_db_instance" "orders" {
  identifier          = "acme-orders"
  engine              = "postgres"
  engine_version      = "16"
  instance_class      = "db.t4g.small"
  allocated_storage   = 20
  username            = "orders_admin"
  password            = var.db_master_password
  skip_final_snapshot = true
}
