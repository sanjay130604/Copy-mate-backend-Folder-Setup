framework_templates = {
    "AIDA": "Attention, Interest, Desire, Action",
    "PAS": "Problem, Agitation, Solution"
}

def list_frameworks():
    return {"available_frameworks": list(framework_templates.keys())}

def get_framework_template(name: str):
    return framework_templates.get(name)

def suggest_framework(product_description: str):
    if not product_description:
        raise ValueError("Missing 'product_description'")
    if "problem" in product_description.lower():
        return "PAS"
    return "AIDA"
