from src.copymate_ai.api.main import app

# if __name__ == "__main__":
#     import uvicorn
#     uvicorn.run("main:app", host="127.0.0.1", port=8002, reload=True)
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("src.copymate_ai.api.main:app", host="127.0.0.1", port=8002, reload=True)
