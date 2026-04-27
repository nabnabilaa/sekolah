import codecs
try:
    with codecs.open("error_log.txt", "r", "utf-16le") as f:
        text = f.read()
    with open("error_utf8.txt", "w", encoding="utf-8") as out:
        out.write(text)
except Exception as e:
    with open("error_utf8.txt", "w") as out:
        out.write(str(e))
