"""Bounded spelling alternatives for Persian/Arabic library search.

Only search terms are expanded. Stored titles, file names and indexes are
unchanged. Latin-only searches keep their original query path.
"""

import re

_ARABIC = re.compile(r"[\u0600-\u06ff]")
_MARKS = re.compile(r"[\u0640\u064b-\u065f\u0670]")
_TO_PERSIAN = str.maketrans("يىك", "ییک")
_TO_ARABIC = str.maketrans("یک", "يك")
_TO_ASCII_DIGITS = str.maketrans("۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩", "01234567890123456789")
_TO_PERSIAN_DIGITS = str.maketrans("0123456789", "۰۱۲۳۴۵۶۷۸۹")
_TO_ARABIC_DIGITS = str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩")


def persian_search_variants(term: str) -> list[str]:
    """Original plus common uniform spelling variants, at most seven."""
    if not _ARABIC.search(term):
        return [term]
    canonical = _MARKS.sub("", term).translate(_TO_PERSIAN).translate(_TO_ASCII_DIGITS)
    if not canonical.strip():
        return [term]
    variants = [term]
    for spelling in (canonical, canonical.translate(_TO_ARABIC)):
        variants.extend(
            (
                spelling,
                spelling.translate(_TO_PERSIAN_DIGITS),
                spelling.translate(_TO_ARABIC_DIGITS),
            )
        )
    return list(dict.fromkeys(variants))
