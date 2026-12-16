import modal

app = modal.App("first-function")
image = modal.Image.debian_slim().pip_install("fastapi[standard]")


@app.function(image=image)
@modal.fastapi_endpoint(method="GET")
def square(x: int) -> dict[str, int]:
    print(f"Received square request: x={x}")
    # TODO: Return the square of x instead of x.
    return {"square": x}
