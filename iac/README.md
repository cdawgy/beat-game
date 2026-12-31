# Putting Beatwalker online

The game is static files in a private S3 bucket, served by CloudFront at https://beatwalker.dawgbox.xyz.

| Folder | Holds | Applied by |
| --- | --- | --- |
| `access` | The role GitHub deploys with | You, when permissions change |
| `site` | Bucket, CloudFront, certificate and DNS records | You the first time, then GitHub |

Every push to `main` runs `.github/workflows/deploy.yml`: check the types, build, apply `site`, upload, clear the cache, and check that the live page is the one just built.

## First time

```bash
aws login --region eu-west-1
export TF_VAR_account_id=<your AWS account number>
export TF_VAR_state_bucket=<your Terraform state bucket>

cd iac/access
terraform init -backend-config="bucket=$TF_VAR_state_bucket"
terraform plan -out=access.tfplan
terraform apply access.tfplan

cd ../site
terraform init -backend-config="bucket=$TF_VAR_state_bucket"
terraform plan -out=site.tfplan
terraform apply site.tfplan
```

CloudFront takes a few minutes. The address answers with an error until the first push to `main` uploads the game.

## Good to know

- GitHub can only change the `beatwalker` bucket, its CloudFront site and its DNS records. Anything new, such as another certificate, fails with `AccessDenied`: apply `site` yourself instead.
- The `dawgbox.xyz` zone is managed elsewhere. It is only read here.
- The account number and the state bucket are not in the code. GitHub reads them from the repository secrets `AWS_ACCOUNT_ID` and `TF_STATE_BUCKET`. State is under `beatwalker/` in that bucket.
- Browsers keep a recording for a day. If you replace one, give the file a new name so nobody hears the old one.
