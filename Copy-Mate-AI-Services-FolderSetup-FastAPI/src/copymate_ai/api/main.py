# # from fastapi import FastAPI
# # from .v1 import endpoints

# # app = FastAPI(title="CopyMate AI Service", version="1.0")
# # app.include_router(endpoints.router, prefix="/api/v1")

# # @app.get("/")
# # def root():
# #     return {"message": "CopyMate AI Service is running successfully!"}

# from fastapi import FastAPI
# from src.copymate_ai.api.v1 import endpoints
# from fastapi.middleware.cors import CORSMiddleware
# app = FastAPI(title="CopyMate AI Service", version="3.0")

# app.include_router(endpoints.router, prefix="/api/v1")

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=[
#         "http://localhost:5173",
#         "http://localhost:5174",
#         "http://127.0.0.1:5173",
#         "http://127.0.0.1:5174"
#     ],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# @app.get("/")
# def root():
#     return {"message": "CopyMate AI Service is running successfully!"}

# if __name__ == "__main__":
#     import uvicorn
#     uvicorn.run("src.copymate_ai.api.main:app", host="127.0.0.1", port=8002, reload=True)



from fastapi import FastAPI
from src.copymate_ai.api.v1 import endpoints

app = FastAPI(title="CopyMate AI Service", version="3.0")

app.include_router(endpoints.router, prefix="/api/v1")

@app.get("/")
def root():
    return {"message": "CopyMate AI Service is running successfully!"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("src.copymate_ai.api.main:app", host="127.0.0.1", port=8002, reload=True)
