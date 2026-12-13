from utils.persian_search import persian_search_variants


def test_latin_queries_are_unchanged():
    for value in ("Final Fantasy 7", "a9b5b345", "123", "100%"):
        assert persian_search_variants(value) == [value]


def test_common_letter_variants():
    variants = persian_search_variants("كليد")
    assert variants == ["كليد", "کلید"]
    assert persian_search_variants("کلید") == ["کلید", "كليد"]


def test_digit_variants():
    variants = persian_search_variants("بازی ۲")
    assert {"بازی 2", "بازی ۲", "بازی ٢", "بازي 2"} <= set(variants)
    assert len(variants) <= 7
    assert len(set(variants)) == len(variants)


def test_diacritics_and_tatweel():
    assert "بازی" in persian_search_variants("بَـازی")
    assert persian_search_variants("\u064b") == ["\u064b"]


def test_query_wildcards_and_separators_are_preserved():
    variants = persian_search_variants("كليد_۲%")
    assert all("_" in variant and "%" in variant for variant in variants)
