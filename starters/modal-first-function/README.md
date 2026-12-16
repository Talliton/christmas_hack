# Deploy your first Modal function

Deploy a public HTTP endpoint that takes an integer and returns its square.
These steps come from the docs. We did not run them on a Modal account.

## 1. Set up

You need Python, a terminal and a [Modal account](https://modal.com/docs/guide/getting-started).
Review the [billing guide](https://modal.com/docs/guide/billing) and your workspace’s Usage & Billing page.
Your usage may incur charges.
This exercise uses a public URL; do not send private data to it.
See [proxy tokens](https://modal.com/docs/guide/webhook-proxy-auth) before deploying something that needs protection.

From this directory, in your Python environment:

```sh
pip install modal
modal setup
modal token info
```

The last command checks that your local token works.

## 2. Edit and deploy

Open `starter.py` and fix the return value. The response should have a `square` key with the square of the input.
If you get stuck, compare your code with `finished.py`.
An image with FastAPI and the [web endpoint decorator](https://modal.com/docs/guide/webhooks) are already set up.

```sh
modal deploy starter.py
```

Copy the URL printed by [the deploy command](https://modal.com/docs/cli/latest/deploy).
To deploy the finished example instead, use `modal deploy finished.py`. Both files use the same App name, so deploying one replaces the other.
See [App lifecycle](https://modal.com/docs/guide/apps).

## 3. Check the result

```sh
python check.py 'PASTE_YOUR_ENDPOINT_URL_HERE'
modal app logs first-function
```

The checker expects responses of `{"square":49}` for 7 and `{"square":16}` for −4.
Find `first-function` in your dashboard and look for `Received square request` in its [App logs](https://modal.com/docs/cli/latest/app#modal-app-logs).

## 4. Clean up

When you’re done, [stop the App](https://modal.com/docs/cli/latest/app#modal-app-stop):

```sh
modal app stop first-function
```
