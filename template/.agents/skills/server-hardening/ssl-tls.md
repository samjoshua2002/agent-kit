# SSL / TLS

- Certificate from Let's Encrypt (`certbot --apache`) or the institution; renew automatically; alert before expiry.
- TLS 1.2 and 1.3 only; disable SSLv3, TLS 1.0, 1.1; modern cipher list (Mozilla "intermediate").
- Redirect HTTP→HTTPS (301) and send HSTS (`max-age=31536000; includeSubDomains`) **after** HTTPS is confirmed working everywhere.
- Cookies: `Secure` flag on; the code detects HTTPS through `$_SERVER['HTTPS']` or `X-Forwarded-Proto`.
- Mixed content: every link, font, script and map uses `https://`.
- Test: SSL Labs (grade A), `curl -I http://site` shows the redirect, `curl -I https://site` shows HSTS.
- Behind an institutional proxy or CDN, ask who terminates TLS and make sure `X-Forwarded-Proto` is passed.
