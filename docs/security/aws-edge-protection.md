# AWS edge protection for alamops.com

Production does not use Cloudflare or CloudFront. The public request path is:

```text
Internet -> regional AWS WAF associated with the public ALB -> Kubernetes Ingress -> Service -> Next.js pod
```

The infrastructure is split across three repositories:

- `k8s-aws/waf_alamops.tf` creates the regional Web ACL, its rules, metrics and logs.
- `kube_prod/07-applications/alamops-web/ingress.yml` attaches that ACL to the ALB with
  `alb.ingress.kubernetes.io/wafv2-acl-arn`.
- This repository keeps server-side validation, the honeypot and an in-process rate limit as
  defense in depth.

## Contact form protection

`ChallengeContactForm` applies an AWS WAF silent browser challenge to `GET /contact` and
`POST /api/contact` on `www.alamops.com`. A normal browser receives its WAF token while opening
the contact page and can then submit the form. A bot that posts directly to the API has no valid
token and never reaches the pod. The token immunity time is one hour.

`RateLimitSensitiveEndpoints` independently limits each source IP to 10 requests in 10 minutes
for `/api/contact` and `/api/admin/auth/login`. `GlobalRateLimit` limits abusive traffic across
the whole site. These limits are shared across every replica because enforcement happens at the
ALB's Web ACL rather than in a pod.

The client accepts a contact submission only when the origin returns JSON containing
`{"ok": true}`. This is important because an AWS WAF challenge response uses HTTP 202: checking
only `response.ok` would incorrectly display a success message for a blocked API request.

AWS charges for Challenge evaluations in addition to normal WAF request charges. Monitor the
`ChallengeContactForm` metric and WAF logs when tuning the immunity time.

## Other active controls

- `BlockSearchConsoleSpam` returns a small `404` with `X-Robots-Tag: noindex, nofollow` for the
  confirmed `/casinoet` and `/virtuals` prefixes before they reach Kubernetes.
- `BlockInvalidHosts` accepts only `alamops.com`, `www.alamops.com` and `back.alamops.com`.
- AWS IP reputation and known-bad-input managed groups block with their managed actions.
- Common and SQL injection managed groups remain in `Count` while sampled requests are reviewed.
- WAF logs go to `aws-waf-logs-alamops-web-prod` with cookies and authorization redacted.

The same Web ACL is currently associated with the `alamops-web-prod` and `alamops-back-prod`
ALBs. Rules that are specific to the contact browser challenge therefore include the exact
`www.alamops.com` host condition.

## Operations and verification

After changing `k8s-aws/waf_alamops.tf`:

1. Run `terraform fmt -check` and `terraform validate` in `k8s-aws`.
2. Review a full `terraform plan`; do not apply an unrelated EKS change merely to update WAF.
3. Apply the reviewed plan and confirm the ACL association with
   `aws wafv2 list-resources-for-web-acl`.
4. Open `/contact` in a fresh browser session, wait for the page to render, and verify that the
   form is usable. Do not send a real message during automated verification.
5. Confirm direct requests without a WAF token do not reach the application and inspect the
   `ChallengeContactForm`, `RateLimitSensitiveEndpoints` and `BlockedRequests` metrics.

Search Console shows URLs Google discovered; it is not an AWS billing report. Use WAF and ALB
logs to attribute request volume and cost.

## AWS references

- [AWS WAF CAPTCHA and Challenge behavior](https://docs.aws.amazon.com/waf/latest/developerguide/waf-captcha-and-challenge-actions.html)
- [AWS WAF token immunity times](https://docs.aws.amazon.com/waf/latest/developerguide/waf-tokens-immunity-times.html)
- [AWS WAF rate-based rules](https://docs.aws.amazon.com/waf/latest/developerguide/waf-rate-based-rules.html)
- [AWS Load Balancer Controller annotations](https://kubernetes-sigs.github.io/aws-load-balancer-controller/latest/guide/ingress/annotations/)
