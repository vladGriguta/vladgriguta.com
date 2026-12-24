"""Test behind the article "Întreabă-ți chatbotul fără diacritice".

    pip install snowballstemmer
    python3 analysis/diacritics.py

The same 1,190 Romanian questions are typed in three ways and put to a small assistant that
searches 216 texts and quotes one sentence, or says it found nothing. It uses no language model,
so everyone who runs this gets the same numbers. Writes src/data/diacritics.json.

Questions, texts and answers: XQuAD, Romanian part (Google DeepMind, CC BY-SA 4.0),
downloaded on the first run.
"""
import json
import math
import re
import unicodedata
import urllib.request
from collections import Counter, defaultdict
from pathlib import Path

import snowballstemmer

HERE = Path(__file__).parent
SOURCE = "https://raw.githubusercontent.com/google-deepmind/xquad/master/xquad.ro.json"
NOT_FOUND = "Nu am găsit răspunsul în documente."
REFUSE_BELOW = 0.5  # share of the question's informative words that the best text must hold


def fold(text):
    """'ședință' and the older 'şedinţă' both become 'sedinta'."""
    return "".join(c for c in unicodedata.normalize("NFKD", text) if not unicodedata.combining(c))


# How the question is typed
TYPED = {
    "properly": str,
    "old_letters": lambda q: q.translate(str.maketrans("ȘșȚț", "ŞşŢţ")),  # comma below -> cedilla
    "no_diacritics": fold,
}

# What the search takes for one word
stem = snowballstemmer.stemmer("romanian").stemWords
WORDS = {
    "plain": lambda text: re.findall(r"\w+", text.lower()),
    "folded": lambda text: re.findall(r"\w+", fold(text.lower())),
    "folded_stems": lambda text: stem(re.findall(r"\w+", fold(text.lower()))),
}


class Assistant:
    """BM25 search, then the sentence with the most informative words of the question."""

    def __init__(self, texts, words, k1=1.5, b=0.75):
        self.texts, self.words = texts, words
        counts = [Counter(words(t)) for t in texts]
        sizes = [sum(c.values()) for c in counts]
        mean, n = sum(sizes) / len(sizes), len(texts)
        in_texts = Counter(w for c in counts for w in c)
        self.idf = {w: math.log((n - f + 0.5) / (f + 0.5) + 1) for w, f in in_texts.items()}
        self.unseen = math.log((n + 0.5) / 0.5 + 1)
        self.index = defaultdict(list)
        for i, c in enumerate(counts):
            for w, f in c.items():
                self.index[w].append((i, f * (k1 + 1) / (f + k1 * (1 - b + b * sizes[i] / mean))))
        self.sentences = [[(s, set(words(s))) for s in re.split(r'(?<=[.!?])\s+(?=[A-ZĂÂÎȘȚ„"0-9])', t)] for t in texts]

    def answer(self, question):
        query, scores = sorted(set(self.words(question))), defaultdict(float)  # sorted, so ties never change
        for w in query:
            for i, value in self.index.get(w, ()):
                scores[i] += self.idf[w] * value
        top = sorted(scores, key=lambda i: (-scores[i], i))[:5]
        if not top:
            return NOT_FOUND
        best = set(self.words(self.texts[top[0]]))
        known = sum(self.idf[w] for w in query if w in best)
        if known / sum(self.idf.get(w, self.unseen) for w in query) < REFUSE_BELOW:
            return NOT_FOUND
        candidates = ((s, sum(self.idf[w] for w in query if w in ws) - 0.001 * rank)
                      for rank, i in enumerate(top) for s, ws in self.sentences[i])
        return max(candidates, key=lambda c: c[1])[0]


def normal(text):
    """Lower case, no diacritics, no punctuation, one way to write numbers. For grading only."""
    def number(match):
        raw, decimals = re.sub(r"[ \u00a0]", "", match.group()), ""
        if "." in raw and "," in raw:
            cut = max(raw.rfind("."), raw.rfind(","))
            raw, decimals = raw[:cut], raw[cut + 1:]
        elif not re.fullmatch(r"\d{1,3}(?:[.,]\d{3})+", raw) and len(re.findall(r"[.,]", raw)) == 1:
            raw, decimals = re.split(r"[.,]", raw)
        whole = re.sub(r"[.,]", "", raw).lstrip("0") or "0"
        return whole + ("p" + decimals.rstrip("0") if decimals.rstrip("0") else "")
    text = re.sub(r"\d+(?:[.,]\d+)*(?:[ \u00a0]\d{3}(?!\d))*", number, fold(text).lower())
    return re.sub(r"[^\w%]+", " ", text).strip()


def is_right(answer, expected):
    """The expected words stand in the answer, or nearly all of them do. Without an expected
    answer, because its text was taken out, only "not found" is right."""
    if expected is None:
        return answer == NOT_FOUND
    if answer == NOT_FOUND:
        return False
    said, wanted = normal(answer), normal(expected)
    if wanted and f" {wanted} " in f" {said} ":
        return True
    if re.fullmatch(r"\d+(?:p\d+)?%?", wanted.replace(" ", "")):
        return False
    a, b = Counter(said.split()), Counter(wanted.split())
    same = sum((a & b).values())
    return bool(same) and 2 * same / (sum(a.values()) + sum(b.values())) >= 0.8


def main():
    raw = HERE / "data" / "xquad.ro.json"
    if not raw.exists():
        urllib.request.urlretrieve(SOURCE, raw)
    paragraphs = [p for article in json.loads(raw.read_text("utf-8"))["data"] for p in article["paragraphs"]]
    # Every tenth text is taken out, to see whether the assistant admits it does not know.
    texts = [p["context"] for i, p in enumerate(paragraphs) if i % 10 != 9]
    questions = [(qa["question"], qa["answers"][0]["text"] if i % 10 != 9 else None)
                 for i, p in enumerate(paragraphs) for qa in p["qas"]]
    result = {"questions": len(questions), "texts": len(texts), "right": {}}
    for search, words in WORDS.items():
        assistant = Assistant(texts, words)
        result["right"][search] = {how: sum(is_right(assistant.answer(typed(q)), expected) for q, expected in questions)
                                   for how, typed in TYPED.items()}
        print(f"{search:13}", {how: f"{n} ({n / len(questions):.1%})" for how, n in result["right"][search].items()})
    (HERE.parent / "src" / "data" / "diacritics.json").write_text(json.dumps(result, indent=2) + "\n", "utf-8")


if __name__ == "__main__":
    main()
