from src.copymate_ai.components.persona import read_persona
from src.copymate_ai.components.brand import read_brand
from src.copymate_ai.components.framework import get_framework_template

def generate_copy(data):
    """
    Generates marketing copy for AD, Email, or Social media.
    Handles AIDA, PAS, or other frameworks.
    """
    try:
        persona = read_persona("default")
        brand = read_brand("default")

        product = getattr(data, "product_name", "Product")
        audience = getattr(data, "target_audience", "Audience")
        format_type = getattr(data, "format", "AD").upper()
        framework_name = getattr(data, "framework", "AIDA").upper()
        tone = getattr(data, "tone", persona.get("tone", "Neutral"))
        brand_name = brand.get("brand_name", "Default Brand")

        template = get_framework_template(framework_name)
        if not template:
            raise ValueError(f"Framework '{framework_name}' not found.")

        # --- Copy generation logic ---
        if framework_name == "AIDA":
            if format_type == "AD":
                copy_text = (
                    f"Attention {audience}! Today, discover {product} by {brand_name} — crafted for performance and style. "
                    f"Experience innovation and elevate your lifestyle. Available now. #Innovation #Tech #Brand "
                    f"Contact: 123-456-7890 for more info."
                )
            elif format_type == "EMAIL":
                copy_text = (
                    f"To: {audience.replace(' ', '').lower()}@example.com\n"
                    f"From: info@{brand_name.replace(' ', '').lower()}.com\n"
                    f"Subject: Introducing {product} by {brand_name}\n\n"
                    f"Dear {audience},\n\n"
                    f"We are thrilled to introduce you to {product} by {brand_name}, designed to make your life easier and more enjoyable. "
                    f"With exceptional features, reliable performance, and elegant design, {product} is perfect for enhancing your daily routines. "
                    f"Whether you're seeking convenience, efficiency, or style, {product} delivers on all fronts.\n\n"
                    f"Take advantage of this opportunity today! Visit our website, connect with us, or contact our support team to learn more. "
                    f"{product} is ready to transform your experience and bring you the quality and satisfaction you deserve.\n\n"
                    f"Thank you for choosing {brand_name}.\n\n"
                    f"Best regards,\nThe {brand_name} Team"
                )
            else:  # SOCIAL
                copy_text = (
                    f"{audience}, meet {product} by {brand_name}! 🚀 Designed for performance and style, "
                    f"{product} makes your life simpler, more enjoyable, and productive. "
                    f"Experience innovation and quality like never before.\n\n"
                    f"Available today! Check it out online or contact us at 123-456-7890 for more information. "
                    f"Join the community of satisfied users who trust {brand_name} for top-notch tech solutions. "
                    f"#Innovation #Tech #Brand #Lifestyle #Productivity"
                )

        elif framework_name == "PAS":
            if format_type == "AD":
                copy_text = f"{audience}, struggling? {product} by {brand_name} fixes it effortlessly. Contact: 123-456-7890."
            elif format_type == "EMAIL":
                copy_text = (
                    f"To: {audience.replace(' ', '').lower()}@example.com\n"
                    f"From: info@{brand_name.replace(' ', '').lower()}.com\n"
                    f"Subject: Solve your problems with {product} by {brand_name}\n\n"
                    f"Dear {audience},\n\n"
                    f"Do you face daily challenges? {product} by {brand_name} solves problems efficiently with smart design, "
                    f"reliable performance, and practical features. Experience ease, comfort, and productivity like never before. "
                    f"Upgrade your daily life with {product} today.\n\n"
                    f"Thank you for choosing {brand_name}.\n\n"
                    f"Best,\nThe {brand_name} Team"
                )
            else:  # SOCIAL
                copy_text = (
                    f"{audience}, tired of everyday struggles? {product} by {brand_name} makes life easier and more productive. "
                    f"Learn more and contact us: 123-456-7890. #Solutions #Tech #Brand #Productivity"
                )

        else:  # Other frameworks
            copy_text = f"{product} by {brand_name} — designed for {audience} with {tone} tone, delivering quality and satisfaction."

        rationale = f"Generated using {framework_name} framework with tone '{tone}' for {format_type} format."

        return {"copy": copy_text.strip(), "rationale": rationale}

    except Exception as e:
        raise ValueError(f"Copy generation failed: {e}")

def generate_variants(product_name: str, target_audience: str, tone: str, num_variants: int = 3):
    """Generate multiple catchy slogan variants using AI."""
    try:
        model = genai.GenerativeModel("models/gemini-2.5-flash")
        prompt = (
            f"Generate {num_variants} catchy, professional marketing slogans for "
            f"{product_name}, targeting {target_audience}, with a {tone} tone. "
            "Keep each slogan short, impactful, and unique."
        )
        response = model.generate_content(prompt)
        slogans = [
            line.strip("-• ").strip()
            for line in getattr(response, "text", "").split("\n")
            if line.strip()
        ]
        return {"slogans": slogans[:num_variants]}
    except Exception as e:
        raise ValueError(f"Generating variants failed: {e}")


def refine_slogans(existing_slogans: list, feedback: str):
    """Refine existing slogans based on user feedback using AI."""
    if not existing_slogans or not isinstance(existing_slogans, list):
        raise ValueError("existing_slogans must be a non-empty list.")
    try:
        model = genai.GenerativeModel("models/gemini-2.5-flash")
        joined_slogans = "\n".join(existing_slogans)
        prompt = (
            f"Here are some slogans:\n{joined_slogans}\n\n"
            f"Feedback: {feedback}\n"
            "Refine and rewrite the slogans based on the feedback. Return improved versions."
        )
        response = model.generate_content(prompt)
        refined = [
            line.strip("-• ").strip()
            for line in getattr(response, "text", "").split("\n")
            if line.strip()
        ]
        return {"refined_slogans": refined}
    except Exception as e:
        raise ValueError(f"Refining slogans failed: {e}")