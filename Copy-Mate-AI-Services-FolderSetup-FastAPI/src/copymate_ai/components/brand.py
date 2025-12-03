# import uuid

# DEFAULT_BRAND = {
#     "brand_id": "default",
#     "brand_name": "Default Brand",
#     "tone": "Neutral",
#     "target_audience": "General Audience",
#     "core_keywords": ["default", "generic"],
#     "description": "Default brand for testing"
# }

# brands = {"default": DEFAULT_BRAND.copy()}

# def save_brand(brand_data: dict):
#     brand_id = str(uuid.uuid4())
#     brand = {**brand_data, "brand_id": brand_id}
#     brands[brand_id] = brand
#     return brand

# def read_brand(brand_id: str = "default"):
#     return brands.get(brand_id, DEFAULT_BRAND)


import uuid

DEFAULT_BRAND = {
    "brand_id": "default",
    "brand_name": "Default Brand",
    "tone": "Neutral",
    "target_audience": "General Audience",
    "core_keywords": ["default", "generic"],
    "description": "Default brand for testing"
}

brands = {"default": DEFAULT_BRAND.copy()}

def save_brand(brand_data: dict):
    brand_id = str(uuid.uuid4())
    brand = {**brand_data, "brand_id": brand_id}
    brands[brand_id] = brand
    return brand

def read_brand(brand_id: str = "default"):
    return brands.get(brand_id, DEFAULT_BRAND)
