import argparse
import json
from urllib.parse import urlencode, urlsplit
from urllib.request import urlopen


def main() -> int:
    parser = argparse.ArgumentParser(description="Check your square endpoint.")
    parser.add_argument("url", help="The endpoint URL printed by modal deploy")
    args = parser.parse_args()
    endpoint = urlsplit(args.url)
    if endpoint.scheme not in ("http", "https") or not endpoint.netloc:
        parser.error("provide an absolute HTTP or HTTPS endpoint URL")
    if endpoint.query or endpoint.fragment:
        parser.error("provide the endpoint URL without a query string or fragment")

    for x in (7, -4):
        url = endpoint._replace(query=urlencode({"x": x})).geturl()
        try:
            with urlopen(url, timeout=30) as response:
                result = json.load(response)
        except (OSError, ValueError) as error:
            print(f"FAIL: x={x}: {error}")
            return 1

        expected = {"square": x * x}
        if result != expected or type(result["square"]) is not int:
            print(f"FAIL: x={x}: expected {expected!r}, got {result!r}")
            return 1
        print(f"PASS: x={x}: {result}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
