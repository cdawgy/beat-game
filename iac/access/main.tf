terraform {
  required_version = ">= 1.16.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.75"
    }
  }

  backend "s3" {
    key          = "beatwalker/access/terraform.tfstate"
    region       = "eu-west-1"
    encrypt      = true
    use_lockfile = true
  }
}

variable "account_id" {
  description = "The AWS account the game lives in."
  type        = string
}

variable "state_bucket" {
  description = "The bucket that holds the Terraform state."
  type        = string
}

provider "aws" {
  region              = "eu-west-1"
  allowed_account_ids = [var.account_id]

  default_tags {
    tags = {
      Project   = "beatwalker"
      ManagedBy = "terraform"
    }
  }
}

locals {
  domain_name    = "beatwalker.dawgbox.xyz"
  github_issuer  = "token.actions.githubusercontent.com"
  github_subject = "repo:cdawgy@52677243/beat-game@1518434673:ref:refs/heads/main"
  site_bucket    = "arn:aws:s3:::beatwalker-site-${var.account_id}"
  state_bucket   = "arn:aws:s3:::${var.state_bucket}"
}

data "aws_route53_zone" "dawgbox" {
  name = "dawgbox.xyz"
}

data "aws_iam_policy_document" "github_trust" {
  statement {
    actions = ["sts:AssumeRoleWithWebIdentity"]

    principals {
      type        = "Federated"
      identifiers = ["arn:aws:iam::${var.account_id}:oidc-provider/${local.github_issuer}"]
    }

    condition {
      test     = "StringEquals"
      variable = "${local.github_issuer}:aud"
      values   = ["sts.amazonaws.com"]
    }

    condition {
      test     = "StringEquals"
      variable = "${local.github_issuer}:sub"
      values   = [local.github_subject]
    }
  }
}

data "aws_iam_policy_document" "deploy" {
  statement {
    sid       = "ListState"
    actions   = ["s3:ListBucket"]
    resources = [local.state_bucket]

    condition {
      test     = "StringLike"
      variable = "s3:prefix"
      values   = ["beatwalker/site/*", "env:/*"]
    }
  }

  statement {
    sid       = "ReadAndWriteState"
    actions   = ["s3:GetObject", "s3:PutObject"]
    resources = ["${local.state_bucket}/beatwalker/site/*"]
  }

  statement {
    sid       = "ReleaseStateLock"
    actions   = ["s3:DeleteObject"]
    resources = ["${local.state_bucket}/beatwalker/site/*.tflock"]
  }

  statement {
    sid       = "ManageSiteBucket"
    actions   = ["s3:*"]
    resources = [local.site_bucket, "${local.site_bucket}/*"]
  }

  statement {
    sid = "Look"
    actions = [
      "acm:DescribeCertificate",
      "acm:GetCertificate",
      "acm:ListTagsForCertificate",
      "cloudfront:Get*",
      "cloudfront:List*",
      "route53:GetChange",
      "route53:ListHostedZones",
      "route53:ListHostedZonesByName",
    ]
    resources = ["*"]
  }

  statement {
    sid = "ReadZone"
    actions = [
      "route53:GetHostedZone",
      "route53:ListResourceRecordSets",
      "route53:ListTagsForResource",
    ]
    resources = [data.aws_route53_zone.dawgbox.arn]
  }

  statement {
    sid       = "ChangeOwnRecords"
    actions   = ["route53:ChangeResourceRecordSets"]
    resources = [data.aws_route53_zone.dawgbox.arn]

    condition {
      test     = "ForAllValues:StringLike"
      variable = "route53:ChangeResourceRecordSetsNormalizedRecordNames"
      values   = [local.domain_name, "*.${local.domain_name}"]
    }
  }

  statement {
    sid = "ChangeOwnDistribution"
    actions = [
      "cloudfront:CreateInvalidation",
      "cloudfront:TagResource",
      "cloudfront:UntagResource",
      "cloudfront:UpdateDistribution",
    ]
    resources = ["arn:aws:cloudfront::${var.account_id}:distribution/*"]

    condition {
      test     = "StringEquals"
      variable = "aws:ResourceTag/Project"
      values   = ["beatwalker"]
    }
  }
}

resource "aws_iam_role" "deploy" {
  name                 = "beatwalker-deploy"
  description          = "GitHub Actions deploys ${local.domain_name} with this role."
  assume_role_policy   = data.aws_iam_policy_document.github_trust.json
  max_session_duration = 3600
}

resource "aws_iam_role_policy" "deploy" {
  name   = "deploy"
  role   = aws_iam_role.deploy.id
  policy = data.aws_iam_policy_document.deploy.json
}

output "deploy_role_arn" {
  value = aws_iam_role.deploy.arn
}
