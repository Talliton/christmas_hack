"""Checks your deployed link. Usage: python check.py https://your-link.modal.run"""
import json
import sys
import urllib.request

if len(sys.argv) != 2 or not sys.argv[1].startswith("https://") and "127.0.0.1" not in sys.argv[1]:
    sys.exit("Add your link, for example: python check.py https://your-link.modal.run")

link = sys.argv[1].rstrip("/")
print("Calling your function. The first call can be slow, because a container has to start.")
for x in (7, 12, 0):
    try:
        with urllib.request.urlopen(f"{link}/?x={x}", timeout=120) as reply:
            answer = json.load(reply).get("answer")
    except Exception as error:
        sys.exit(f"The call failed: {error}\nLook at: modal app logs first-function")
    if answer != x * x:
        sys.exit(f"Not yet. For {x} we expected {x * x}, but got {answer}.")
    print(f"  {x} -> {answer}")
print("It works. Your function is online and anyone with the link can call it.")
