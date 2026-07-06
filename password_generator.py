import math
import secrets
import string


class PasswordGenerationError(Exception):
    pass


SYMBOLS = "!@#$%&*()-_=+[]{};:,.<>?"
AMBIGUOUS = "0O1lI|`'\""


def to_boolean(value):
    return value is True or value == "true" or value == "on" or value == 1 or value == "1"


def get_length(value):
    try:
        length = int(value)
    except Exception:
        raise PasswordGenerationError("O tamanho da senha precisa ser um número válido.")

    if length < 8:
        raise PasswordGenerationError("A senha precisa ter pelo menos 8 caracteres.")

    if length > 64:
        raise PasswordGenerationError("A senha pode ter no máximo 64 caracteres.")

    return length


def clean_characters(characters, exclude_ambiguous):
    if not exclude_ambiguous:
        return characters

    return "".join(character for character in characters if character not in AMBIGUOUS)


def build_options(data):
    length = get_length(data.get("length", 16))
    exclude_ambiguous = to_boolean(data.get("excludeAmbiguous", False))

    groups = []
    enabled = {
        "uppercase": to_boolean(data.get("uppercase", True)),
        "lowercase": to_boolean(data.get("lowercase", True)),
        "numbers": to_boolean(data.get("numbers", True)),
        "symbols": to_boolean(data.get("symbols", True))
    }

    if enabled["uppercase"]:
        groups.append(clean_characters(string.ascii_uppercase, exclude_ambiguous))

    if enabled["lowercase"]:
        groups.append(clean_characters(string.ascii_lowercase, exclude_ambiguous))

    if enabled["numbers"]:
        groups.append(clean_characters(string.digits, exclude_ambiguous))

    if enabled["symbols"]:
        groups.append(clean_characters(SYMBOLS, exclude_ambiguous))

    groups = [group for group in groups if group]

    if not groups:
        raise PasswordGenerationError("Escolha pelo menos um tipo de caractere.")

    if length < len(groups):
        raise PasswordGenerationError("O tamanho escolhido é pequeno demais para os critérios selecionados.")

    pool = "".join(groups)

    if not pool:
        raise PasswordGenerationError("Não foi possível montar os caracteres da senha.")

    return length, groups, pool, enabled


def calculate_strength(length, pool_size, selected_groups):
    entropy = length * math.log2(pool_size) if pool_size > 1 else 0
    variety_bonus = selected_groups * 8
    length_bonus = min(length * 3, 80)
    score = min(100, round((entropy * 0.62) + variety_bonus + length_bonus))

    if length < 10:
        score = min(score, 42)

    if selected_groups == 1:
        score = min(score, 48)

    if score >= 86:
        strength = "Excelente"
    elif score >= 70:
        strength = "Forte"
    elif score >= 48:
        strength = "Média"
    else:
        strength = "Fraca"

    return score, strength, round(entropy, 2)


def generate_details(length, selected_groups, score):
    details = []

    if length >= 16:
        details.append("Tamanho recomendado para boa segurança.")
    else:
        details.append("Aumentar o tamanho melhora a segurança.")

    if selected_groups >= 3:
        details.append("Boa variedade de caracteres selecionada.")
    else:
        details.append("Use mais tipos de caracteres para aumentar a força.")

    if score >= 86:
        details.append("Senha adequada para contas importantes.")
    elif score >= 70:
        details.append("Senha forte para uso geral.")
    elif score >= 48:
        details.append("Senha aceitável, mas ainda pode melhorar.")
    else:
        details.append("Senha fraca para contas sensíveis.")

    return details


def generate_password(data):
    length, groups, pool, enabled = build_options(data)
    selected = [secrets.choice(group) for group in groups]
    remaining = [secrets.choice(pool) for item in range(length - len(selected))]
    characters = selected + remaining
    secrets.SystemRandom().shuffle(characters)
    password = "".join(characters)
    selected_groups = sum(1 for value in enabled.values() if value)
    score, strength, entropy = calculate_strength(length, len(pool), selected_groups)

    return {
        "password": password,
        "score": score,
        "strength": strength,
        "entropy": entropy,
        "details": generate_details(length, selected_groups, score)
    }
