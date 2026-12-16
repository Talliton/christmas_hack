import modal

image = modal.Image.debian_slim().pip_install("fastapi[standard]")
app = modal.App("first-function", image=image)


@app.function()
@modal.fastapi_endpoint()
def square(x: int):
    answer = None  # TODO: make this the square of x
    return {"answer": answer}
